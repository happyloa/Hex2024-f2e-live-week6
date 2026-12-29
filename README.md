![Vivre 預覽](public/thumb.webp)

# Vivre 內容訂閱網站

六角學院 2024 切版直播班第六週作業，使用 Nuxt 4、Vue 3、Tailwind CSS 4，實作桌面及行動版介面。

- [線上展示](https://vivre.worksbyaaron.com/)
- [設計稿](https://www.figma.com/design/zpJK5cEuejmXdd2Dyth3PC/2024-%E5%88%87%E7%89%88%E7%9B%B4%E6%92%AD%E7%8F%AD-W6---%E5%85%A7%E5%AE%B9%E8%A8%82%E9%96%B1%E7%B6%B2%E7%AB%99)

## 開發

使用 `.node-version` 指定的 Node.js 24.22.2 與 npm 12.2 以上。

```sh
npm ci
npm run dev
```

開啟 `http://localhost:3000/`。Windows PowerShell 若阻擋 `npm.ps1`，請改用 `npm.cmd`。

| 指令                | 用途                              |
| ------------------- | --------------------------------- |
| `npm run dev`       | 啟動開發伺服器                    |
| `npm run build`     | 產生靜態網站至 `dist`             |
| `npm run preview`   | 預覽 `dist`                       |
| `npm test`          | 用 Playwright 測試 `dist`         |
| `npm run typecheck` | 檢查 Nuxt、Vue 與 TypeScript 型別 |
| `npm run format`    | 格式化原始碼及排序 Tailwind 類別  |
| `npm run verify`    | 檢查格式與型別，建置後執行測試    |
| `npm audit`         | 查詢最新依賴漏洞報告              |

所有頁面都在建置時產生 HTML，部署後不需要伺服器程式。Cloudflare Pages 使用 `npm run build` 與輸出目錄 `dist`，轉址與快取標頭由 Nitro 寫入 `dist/_redirects` 與 `dist/_headers`。新頁面如果沒有任何不帶參數的連結指向它，要加進 `nuxt.config.ts` 的 `prerender.routes`，否則不會產生。

測試使用電腦上已安裝的 Chrome，跑之前要先建置。涵蓋主要操作流程、hover 與錯誤狀態、站內連結、六種寬度的水平捲動，以及字型是否缺字。設定 `BASE_URL` 可以改測線上網站：

```sh
BASE_URL=https://vivre.worksbyaaron.com npm test
```

推送到 `main` 或開 pull request 時，GitHub Actions 會執行 `npm run verify` 與 `npm audit`。

## 結構

```text
app/
├── app.vue                 共用頁面骨架
├── assets/css/main.css     Tailwind 主題與共用樣式
├── error.vue               404 與錯誤頁
├── components/Atom/        按鈕、圖片、標籤、麵包屑、輪播控制鈕
├── components/Article/     文章卡、延伸閱讀、設計稿示範文章
├── components/Form/        欄位、核取方塊、登入註冊表單
├── components/Home/        首頁各區塊
├── components/Layout/      導覽、搜尋、行動選單、頁尾
├── components/Plan/        方案卡
├── composables/            輪播、表單驗證、SEO、會員與訂閱示範狀態
├── data/                   文章、首頁、方案與大事記資料、圖片寬度清單
├── plugins/reveal.ts       捲動進場動畫指令 v-reveal
├── plugins/preload-images.ts 圖片預載指令 v-preload-images
├── plugins/full-font.client.ts 需要時才載入完整中文字型
├── utils/images.ts         組出圖片的 srcset 與 sizes
└── pages/                  頁面與檔案路由
modules/subset-fonts.ts     建置時產生字型子集
public/                     WebP 圖片與 SVG 圖示
tests/                      Playwright 測試與本機靜態伺服器
nuxt.config.ts              Nuxt 與 Tailwind Vite 整合
wrangler.jsonc              Cloudflare Pages 輸出目錄與相容日期
```

設計稿內的頁面：`/`、`/about`、`/articles/private-island-camping`、`/login`、`/register`、`/plans`、`/plans/payment` 與 `/plans/payment/completed`。

設計稿只有連結、沒有畫面，另外依設計規範補上的頁面：

| 路徑               | 內容                                           |
| ------------------ | ---------------------------------------------- |
| `/articles`        | 文章列表，可用主題、標籤、會員專屬與關鍵字篩選 |
| `/articles/[slug]` | 其餘文章的內文頁                               |
| `/contact`         | 投稿與聯絡表單                                 |
| `/member`          | 帳號與訂閱狀態                                 |
| 404                | 找不到頁面                                     |

舊網址 `/article` 會轉址到 `/articles/private-island-camping`。

圖片使用 WebP、響應式來源及明確尺寸；首頁主視覺優先載入，其餘內容圖片延遲載入。頁籤與輪播區塊快捲進畫面時，會先把整組圖片載好，切換時不用再等。首頁下半部的區塊套用 `content-visibility: auto`，接近畫面時才排版。

課程素材包的圖片只有 1 倍大小，在高解析螢幕上會模糊。網站改用同一批照片在 Unsplash 的原圖，照素材的範圍重新裁切；找不到原圖的四張（湖畔帳篷、保冷箱、帳篷裡的女子、城市街道）取自設計稿。促銷區的兩張插圖重畫成 SVG。素材包沒有的 `projects-2` 是 [Timothy Buck 的房間照](https://unsplash.com/photos/psrloDbaZc8)，手機版 `read-1` 是 [露營車照片](https://unsplash.com/photos/TcgASSD5G04)的完整構圖。

每張照片有兩到三種寬度，檔名是 `名稱-寬度.webp`，寬度登記在 `app/data/image-widths.json`，由瀏覽器依螢幕挑選。換圖時請一併更新這份清單；同名檔案會在 Cloudflare 快取一天。

Noto Serif TC、Newsreader 可變字型與 Libertinus Sans 來自 Fontsource，建置時不依賴 Google Fonts。`modules/subset-fonts.ts` 會掃描 `app/` 裡的文字，只打包用到的字，並依首頁、示範文章、其他頁面與文章內文分檔，改文案後重新建置即可。使用者在搜尋或表單輸入其他字時，才載入完整的 Noto Serif TC。

行動選單使用原生 dialog 處理焦點、Escape 及關閉後的焦點還原。輪播使用 CSS scroll snap，手機可直接滑動。系統設定為減少動態效果時，動畫與自動輪播會停用。

## 依賴維護

新增或更新套件時，一起提交 `package.json` 與 `package-lock.json`，並執行 `npm run verify` 與 `npm audit`。`npm ci` 只透過 `nuxt prepare` 產生型別，沒有本地依賴補丁或修補腳本。`allowScripts` 僅授權鎖檔中的 esbuild 安裝腳本。

- 保留 TypeScript 5.9：TypeScript 7.1.2 與目前 `vue-tsc` 3.4.5 的整合實測無法啟動，待相容後再升級。
- 兩項限定父套件版本的 `overrides` 將 `@mapbox/node-pre-gyp` 的 tar 升至 8.2.3、`readdir-glob` 的 minimatch 升至 11.0.28，以修復安全問題。父套件更新後需重新檢查並移除不再需要的覆寫。
- 2026-12-29 的 `npm audit` 回報 0 項漏洞。

## 展示範圍

登入、註冊、付款、折扣碼與聯絡表單只在瀏覽器檢查格式，沒有後端服務或實際收款，內容不會送出。年繳金額與日期為設計稿示範資料；月繳金額，以及設計稿沒有提供的文章標題、摘要與內文，是為了展示而編寫。

登入後只在 `sessionStorage` 保留帳號名稱，密碼與卡號不會儲存。

付款成功頁會透過 `useDemoSubscription` 更新 `sessionStorage` 的 `isSubscribed`，文章頁據此移除遮罩，同一分頁重新整理仍保留。瀏覽器停用儲存時，退回本次瀏覽的記憶體狀態。完整文章仍在前端，正式會員服務須由伺服器驗證身分、付款與內容存取權限。
