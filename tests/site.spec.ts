import { expect, pages, test } from "./fixtures";
import { test as plain } from "@playwright/test";

test("所有內部連結都能開啟，且頁面用字都在子集字型內", async ({ request }) => {
  const seen = new Set(pages);
  const queue = [...pages];
  const failed: string[] = [];
  const used = new Set<string>();
  let css = "";

  while (queue.length) {
    const batch = queue.splice(0, 16);
    const results = await Promise.all(
      batch.map(async (url) => {
        const response = await request.get(url);
        if (response.status() !== 200) failed.push(url);
        return response.text();
      }),
    );
    for (const html of results) {
      for (const [, href = ""] of html.matchAll(/href="(\/[^"#]*)"/g)) {
        const url = href.replaceAll("&amp;", "&");
        if (!css && url.endsWith(".css"))
          css = await (await request.get(url)).text();
        if (seen.has(url) || /\.\w+$/.test(url)) continue;
        seen.add(url);
        queue.push(url);
      }
      const text = html
        .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
        .replace(/<[^>]+>/g, "");
      for (const char of text) if (char > "\u007f") used.add(char);
    }
  }
  expect(failed).toEqual([]);

  const ranges = [
    ...css.matchAll(/@font-face\{[^}]*Noto Serif TC Subset[^}]*\}/g),
  ].flatMap(([rule]) =>
    [...rule.matchAll(/U\+([\da-f?]+)(?:-([\da-f]+))?/gi)].map(
      ([, start = "", end]) =>
        [
          parseInt(start.replaceAll("?", "0"), 16),
          parseInt(end ?? start.replaceAll("?", "f"), 16),
        ] as const,
    ),
  );
  expect(ranges.length).toBeGreaterThan(0);
  const missing = [...used].filter((char) => {
    const code = char.codePointAt(0)!;
    return !ranges.some(([start, end]) => code >= start && code <= end);
  });
  expect(missing).toEqual([]);
});

test("每一頁只下載自己那組字型", async ({ page }) => {
  const sizes: Record<string, number> = {};
  for (const url of ["/", "/articles/private-island-camping"]) {
    await page.goto(url, { waitUntil: "networkidle" });
    sizes[url] = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter(({ name }) => name.includes("/_fonts/"))
        .reduce(
          (total, entry) =>
            total + (entry as PerformanceResourceTiming).encodedBodySize / 1024,
          0,
        ),
    );
    expect(sizes[url]).toBeGreaterThan(0);
  }
  // 分組失效時，首頁會多載其他頁面的字型
  expect(sizes["/"]).toBeLessThan(300);
  expect(sizes["/articles/private-island-camping"]).toBeLessThan(370);
});

for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test(`寬度 ${width}：沒有水平捲動，圖片都正常`, async ({ page }) => {
    test.slow();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 900 });
    for (const url of pages) {
      await page.goto(url, { waitUntil: "load" });
      const broken = await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 40));
        }
        await new Promise((done) => setTimeout(done, 200));
        return [...document.images]
          .filter((image) => image.complete && !image.naturalWidth)
          .map((image) => image.currentSrc);
      });
      expect(broken, url).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(overflow, url).toBeLessThanOrEqual(0);
    }
  });
}

test("舊網址轉址", async ({ request }) => {
  const response = await request.get("/article", { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers().location).toMatch(
    /\/articles\/private-island-camping$/,
  );
});

// 404 回應本身就會在主控台留下訊息，不套用主控台檢查
plain("找不到頁面", async ({ page }) => {
  const response = await page.goto("/articles/nope");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("找不到這個頁面")).toBeVisible();
  await page.getByRole("button", { name: "回到首頁" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
