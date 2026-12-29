import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const main = (page: Page) => page.locator("main");
/** 等 hydration 完成，按鈕才有作用 */
const open = (page: Page, url: string) =>
  page.goto(url, { waitUntil: "networkidle" });

test("大家都在看：點擊與方向鍵切換頁籤", async ({ page }) => {
  await open(page, "/");
  const tabs = page.getByRole("tab");
  await tabs.nth(2).click();
  await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
});

test("大家都在看：切換頁籤時圖片已經載好", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("tablist").scrollIntoViewIfNeeded();
  // 等預載與捲動途中觸發的延遲載入都結束
  await page.waitForTimeout(1500);
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "image") requests.push(request.url());
  });
  for (const tab of await page.getByRole("tab").all()) {
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await page.waitForTimeout(400);
    const loaded = await page
      .locator("#trending-panel img")
      .evaluateAll((images: HTMLImageElement[]) =>
        images.every((image) => image.complete && image.naturalWidth > 0),
      );
    expect(loaded).toBe(true);
  }
  expect(requests).toEqual([]);
});

test("精選文章輪播", async ({ page }) => {
  await open(page, "/");
  const featured = page.locator("section[aria-labelledby=featured-title]");
  const counter = featured.locator("[aria-live]");
  await featured.scrollIntoViewIfNeeded();
  const before = await counter.innerText();
  await featured.getByRole("button", { name: /下一則/ }).click();
  await expect(counter).not.toHaveText(before, { useInnerText: true });
});

test("搜尋與篩選文章", async ({ page }) => {
  await open(page, "/");
  await page.locator("#header-search").fill("露營");
  await page.locator("#header-search").press("Enter");
  await expect(page).toHaveURL(/\/articles\?q=/);
  await expect(main(page).getByRole("status")).toContainText(/共 [1-9]/);

  await open(page, "/articles?q=zzzz");
  await expect(page.getByText("沒有符合條件的文章")).toBeVisible();

  await open(page, "/articles");
  const cards = main(page).getByRole("article");
  const count = await cards.count();
  await page.getByRole("button", { name: "載入更多" }).click();
  expect(await cards.count()).toBeGreaterThan(count);
});

test("訂閱、付款後解鎖會員文章，且不儲存卡號與密碼", async ({ page }) => {
  await open(page, "/articles/private-island-camping");
  await page.getByText("我要訂閱").click();
  await expect(page).toHaveURL(/\/plans$/);
  await page.getByRole("button", { name: "月繳" }).click();
  await expect(page.getByText("NT 749")).toBeVisible();
  await page.getByRole("button", { name: "年繳" }).click();
  await main(page).getByRole("article").nth(1).getByRole("link").click();
  await expect(page).toHaveURL(/\/plans\/payment\?/);
  await expect(page.getByText("玩咖型方案")).toBeVisible();
  await expect(page.getByText("NT 1,908").first()).toBeVisible();

  const pay = page.getByRole("button", { name: "立即付款" });
  await pay.click();
  await expect(main(page).locator("[aria-invalid=true]")).toHaveCount(6);
  await expect(page.locator("label[for=name]")).toHaveCSS(
    "color",
    "rgb(214, 95, 95)",
  );

  await page.locator("#name").fill("測試");
  await page.locator("#password").fill("test-1234");
  await page.locator("#email").fill("test@example.com");
  await page.locator("#card-number").pressSequentially("4242424242424242");
  await page.locator("#expiry-date").pressSequentially("1230");
  await page.locator("#cvv").pressSequentially("123");
  await expect(page.locator("#card-number")).toHaveValue("4242 4242 4242 4242");
  await expect(page.locator("#expiry-date")).toHaveValue("12/30");
  await page.locator("#coupon").fill("ABC");
  await page.getByRole("button", { name: "套用" }).click();
  await expect(page.getByText("查無此折扣碼")).toBeVisible();

  await pay.click();
  await expect(page).toHaveURL(/\/completed/);
  await expect(page.getByText("玩咖型方案")).toBeVisible();
  await page.getByRole("link", { name: "瀏覽文章" }).click();
  await expect(page).toHaveURL(/\/articles\/private-island-camping/);
  await expect(page.getByText("我要訂閱")).toBeHidden();
  const stored = await page.evaluate(() =>
    JSON.stringify([{ ...sessionStorage }, { ...localStorage }]),
  );
  expect(stored).not.toMatch(/4242|test-1234/);
});

test("註冊、登入與登出", async ({ page }) => {
  await open(page, "/register");
  await page.getByRole("button", { name: "立即註冊" }).click();
  await expect(main(page).locator("[aria-invalid=true]")).toHaveCount(3);

  await open(page, "/login");
  await page.locator("#account").fill("demo");
  await page.locator("#password").fill("demo-pass");
  await page.getByRole("button", { name: "立即登入" }).click();
  await expect(page).toHaveURL(/\/member$/);
  await page.getByRole("button", { name: "登出" }).click();
  await expect(page.getByRole("link", { name: "登入 / 註冊" })).toBeVisible();
});

test("聯絡表單", async ({ page }) => {
  await open(page, "/contact");
  const send = page.getByRole("button", { name: "送出" });
  await send.click();
  await expect(page.getByText("請選擇主題")).toBeVisible();
  await page.locator("#name").fill("測試");
  await page.locator("#email").fill("test@example.com");
  await main(page).getByText("秘境尋蹤人").click();
  await page.locator("#message").fill("想看更多露營的文章內容");
  await send.click();
  await expect(page.getByText("內容沒有寄出")).toBeVisible();
});

test.describe("手機", () => {
  test.use({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });

  test("導覽選單", async ({ page }) => {
    await open(page, "/");
    const menu = page.locator("dialog");
    const toggle = page.getByRole("button", { name: "開啟導覽選單" });
    await toggle.click();
    await expect(menu.getByRole("link", { name: "訂閱方案" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await toggle.click();
    await menu.getByRole("link", { name: "關於我們" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(menu).toBeHidden();
  });
});

test.describe("設計規範的 hover 狀態", () => {
  const green = "rgb(86, 149, 115)";

  test("頁籤與側欄只有文字變綠", async ({ page }) => {
    await open(page, "/plans");
    const monthly = page.getByRole("button", { name: "月繳" });
    await monthly.hover();
    await expect(monthly).toHaveCSS("color", green);
    await expect(monthly).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

    await open(page, "/");
    const tab = page.getByRole("tab").nth(1);
    await tab.hover();
    await expect(tab).toHaveCSS("color", green);
    await expect(tab).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });

  test("主題與提案圖片壓上 40% 灰，精選文章圖片變淡", async ({ page }) => {
    await open(page, "/");
    for (const name of ["城市漫遊者", "山女孩的健行筆記"]) {
      const card = main(page).getByRole("link", { name }).first();
      await card.scrollIntoViewIfNeeded();
      await card.hover();
      await expect(card.locator(".bg-neutral-600\\/40")).toHaveCSS(
        "opacity",
        "1",
      );
    }
    const article = page
      .locator("section[aria-labelledby=featured-title] article")
      .first();
    await article.scrollIntoViewIfNeeded();
    await article.hover();
    await expect(article.locator("img")).toHaveCSS("opacity", "0.7");
  });
});
