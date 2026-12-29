import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { defineNuxtModule } from "nuxt/kit";
import { Blob as FontBlob, Face } from "harfbuzzjs";
import subsetFont from "subset-font";

/**
 * 正式版只打包網站實際用到的字。
 *
 * 完整的 Noto Serif TC 有上百個切片，一頁要陸續下載二十多個，每到一個就重排一次。
 * 建置時掃描 app/ 的文字，改成幾個小檔；使用者自己輸入的其他字，
 * 由 plugins/full-font.client.ts 在需要時載入完整字型。
 * 開發模式直接用完整字型，改文案不必重新產生。
 */
const NOTO = "@fontsource-variable/noto-serif-tc";
const NEWSREADER = "@fontsource-variable/newsreader";
const HUMANIST = "@fontsource/libertinus-sans";
const FONT_BASE = "/_fonts";
/** 首頁會顯示的文字所在檔案；頁面標題會由 NuxtRouteAnnouncer 放進每一頁，也算在內 */
const HOME_FILES =
  /^(app\.vue|assets\/|composables\/usePageSeo\.ts|components\/(Atom|Home|Layout)\/|data\/home\.ts|pages\/index\.vue)/;
const ARTICLE_PAGE = "pages/articles/[slug].vue";
/** 小於這個大小就直接寫進 CSS，省下一次請求 */
const INLINE_LIMIT = 4096;
/** 提案區標題與付款金額用的字型，只有這幾個字 */
const HUMANIST_CHARS = [..."Vivre NT0123456789,"];
const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));

interface SourceFace {
  file: string;
  ranges: [number, number][];
}
interface FontFace {
  family: string;
  weight: string;
  data: Buffer;
  chars: string[];
}

const stripComments = (code: string) =>
  code
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");

/**
 * 依出現的地方分組，各自一個檔案，每一頁只下載用得到的。前面的組別已有的字，後面不再重複。
 * home：首頁，以及每頁共用的頁首頁尾
 * designed：設計稿示範文章那一頁
 * core：其他頁面
 * body：其餘文章的內文
 */
async function collectText(appDir: string) {
  const text = { home: "", designed: "", core: "", body: "" };
  const files = new Map<string, string>();
  for (const entry of await readdir(appDir, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile() || !/\.(vue|ts|css)$/.test(entry.name)) continue;
    const path = join(entry.parentPath, entry.name);
    files.set(
      relative(appDir, path).replaceAll("\\", "/"),
      stripComments(await readFile(path, "utf8")),
    );
  }

  const homeData = files.get("data/home.ts") ?? "";
  const featured = homeData.match(/featuredSlugs = \[[^\]]*\]/)?.[0] ?? "";
  const articlePage = files.get(ARTICLE_PAGE) ?? "";
  for (const [path, code] of files) {
    if (HOME_FILES.test(path)) text.home += code;
    else if (path === ARTICLE_PAGE || path.startsWith("components/Article/"))
      text.designed += code;
    else if (path !== "data/articles.ts") text.core += code;
    else {
      // 每篇文章一段，標題、摘要、內文分別歸到會顯示它們的組別
      for (const item of code.split(/^ {2}\{$/m)) {
        const slug = item.match(/slug: "([^"]+)"/)?.[1];
        const listedIn = (source: string) =>
          !slug || source.includes(`"${slug}"`);
        const move = (tier: keyof typeof text) => (match: string) => {
          text[tier] += match;
          return "";
        };
        const fallback = listedIn(articlePage) ? "designed" : "core";
        const rest = item
          .replace(/^ {4}body: \[[\s\S]*?\],$/m, move("body"))
          .replace(
            /^ {4}excerpt:[\s\S]*?",$/m,
            move(listedIn(featured) ? "home" : fallback),
          );
        text[listedIn(homeData) ? "home" : fallback] += rest;
      }
    }
  }

  const seen = new Set<string>();
  return [text.home + ASCII.join(""), text.designed, text.core, text.body].map(
    (source) => {
      const chars = [...new Set(source)].filter(
        (char) => char >= " " && !seen.has(char),
      );
      for (const char of chars) seen.add(char);
      return chars;
    },
  );
}

function parseFaces(css: string): SourceFace[] {
  return [
    ...css.matchAll(
      /url\(\.\/files\/([^)]+)\)[\s\S]*?unicode-range:\s*([^;]+);/g,
    ),
  ].map(([, file = "", ranges = ""]) => ({
    file,
    ranges: ranges.split(",").map((range) => {
      const [start = 0, end = start] = range
        .trim()
        .slice(2)
        .split("-")
        .map((hex) => parseInt(hex, 16));
      return [start, end];
    }),
  }));
}

const inFace = (face: SourceFace, char: string) => {
  const code = char.codePointAt(0)!;
  return face.ranges.some(([start, end]) => code >= start && code <= end);
};

const toUnicodeRange = (chars: string[]) =>
  chars
    .map((char) => char.codePointAt(0)!)
    .sort((a, b) => a - b)
    .reduce<[number, number][]>((ranges, code) => {
      const last = ranges.at(-1);
      if (last && code === last[1] + 1) last[1] = code;
      else ranges.push([code, code]);
      return ranges;
    }, [])
    .map(([start, end]) =>
      start === end
        ? `U+${start.toString(16)}`
        : `U+${start.toString(16)}-${end.toString(16)}`,
    )
    .join(",");

export default defineNuxtModule({
  meta: { name: "subset-fonts" },
  setup(_, nuxt) {
    if (nuxt.options.dev) {
      nuxt.options.css.unshift(
        `${NOTO}/wght.css`,
        `${NEWSREADER}/wght.css`,
        `${HUMANIST}/latin-700.css`,
      );
      return;
    }
    if (nuxt.options._prepare) return;

    const modulesDir = join(nuxt.options.rootDir, "node_modules");
    const outDir = join(nuxt.options.buildDir, "subset-fonts");
    const cssFile = join(outDir, "fonts.css");
    nuxt.options.css.unshift(cssFile);

    const source = (pkg: string, file: string) =>
      readFile(join(modulesDir, pkg, "files", file));
    const subset = (font: Buffer, chars: string[]) =>
      subsetFont(font, chars.join(""), { targetFormat: "woff2" });

    async function subsetNoto(chars: string[]) {
      const faces = parseFaces(
        await readFile(join(modulesDir, NOTO, "wght.css"), "utf8"),
      );
      const latin = faces.find((face) => face.file.includes("-latin-wght"))!;
      const latinChars = chars.filter((char) => inFace(latin, char));
      const others = chars.filter((char) => !inFace(latin, char));

      // 套件附有未切片的中文字型，但不含全形標點；標點改從切片取
      const merged = await subsetFont(
        await source(
          NOTO,
          "noto-serif-tc-chinese-traditional-wght-normal.woff2",
        ),
        others.join(""),
        { targetFormat: "truetype" },
      );
      const covered = new Face(
        new FontBlob(new Uint8Array(merged).buffer),
      ).collectUnicodes();
      const coveredSet = new Set(covered);
      const groups = new Map<string, string[]>([[latin.file, latinChars]]);
      const missing: string[] = [];
      for (const char of others) {
        if (coveredSet.has(char.codePointAt(0)!)) continue;
        const face = faces.findLast((item) => inFace(item, char));
        if (!face) missing.push(char);
        else groups.set(face.file, [...(groups.get(face.file) ?? []), char]);
      }
      if (missing.length)
        console.warn(`[subset-fonts] 字型缺字：${missing.join("")}`);

      const result: FontFace[] = [];
      const push = (data: Buffer, list: string[]) =>
        result.push({
          family: "Noto Serif TC Subset",
          weight: "200 900",
          data,
          chars: list,
        });
      const main = others.filter((char) =>
        coveredSet.has(char.codePointAt(0)!),
      );
      if (main.length) push(await subset(merged, main), main);
      for (const [file, list] of groups)
        if (list.length)
          push(await subset(await source(NOTO, file), list), list);
      return result;
    }

    nuxt.hook("build:before", async () => {
      const tiers = await collectText(nuxt.options.srcDir);
      const latin = tiers.flat().filter((char) => char <= "\u00ff");
      const noto = await Promise.all(tiers.map(subsetNoto));
      const fonts: FontFace[] = [
        ...noto.flat(),
        {
          family: "Newsreader Variable",
          weight: "200 800",
          data: await subset(
            await source(NEWSREADER, "newsreader-latin-wght-normal.woff2"),
            latin,
          ),
          chars: latin,
        },
        {
          family: "Libertinus Sans",
          weight: "700",
          data: await subset(
            await source(HUMANIST, "libertinus-sans-latin-700-normal.woff2"),
            HUMANIST_CHARS,
          ),
          chars: HUMANIST_CHARS,
        },
      ];

      await rm(outDir, { recursive: true, force: true });
      await mkdir(join(outDir, "files"), { recursive: true });
      const rules = await Promise.all(
        fonts.map(async ({ family, weight, data, chars }) => {
          let url = `data:font/woff2;base64,${data.toString("base64")}`;
          if (data.length > INLINE_LIMIT) {
            const hash = createHash("sha256").update(data).digest("hex");
            const name = `${family.toLowerCase().replaceAll(" ", "-")}.${hash.slice(0, 8)}.woff2`;
            await writeFile(join(outDir, "files", name), data);
            url = `${FONT_BASE}/${name}`;
          }
          return `@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) format("woff2");unicode-range:${toUnicodeRange(chars)}}`;
        }),
      );
      await writeFile(cssFile, rules.join("\n"));
      const size = fonts.reduce((sum, { data }) => sum + data.length, 0);
      console.info(
        `[subset-fonts] ${tiers.flat().length} 個字，${fonts.length} 個字型，共 ${Math.round(size / 1024)} KB`,
      );
    });

    nuxt.hook("nitro:config", (config) => {
      (config.publicAssets ??= []).push({
        dir: join(outDir, "files"),
        baseURL: FONT_BASE,
        maxAge: 60 * 60 * 24 * 365,
      });
    });
  },
});
