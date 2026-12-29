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
| `npm run build`     | 建置正式版 Node.js 伺服器         |
| `npm run preview`   | 預覽正式版                        |
| `npm run generate`  | 產生靜態網站至 `.output/public`   |
| `npm run typecheck` | 檢查 Nuxt、Vue 與 TypeScript 型別 |
| `npm run format`    | 格式化原始碼及排序 Tailwind 類別  |
| `npm run verify`    | 檢查格式、型別及正式版建置        |
| `npm audit`         | 查詢最新依賴漏洞報告              |

Node.js 部署於建置後執行 `node .output/server/index.mjs`；純展示網站也可直接部署 `npm run generate` 的靜態輸出。

Cloudflare Pages 使用 `npm run build` 與輸出目錄 `dist`。`wrangler.jsonc` 記錄正式與預覽部署共用的相容日期，並啟用 Nuxt 伺服器所需的 `nodejs_compat`；只設定 Nuxt 的 `compatibilityDate` 不會替 Pages 部署開啟此旗標。

## 結構

```text
app/
├── app.vue                 共用頁面骨架
├── assets/css/main.css     Tailwind 主題與 Fontsource 字型
├── error.vue               404 與錯誤頁
├── components/Atom/        按鈕、圖片、標籤、麵包屑、輪播控制鈕
├── components/Article/     文章卡、延伸閱讀、設計稿示範文章
├── components/Form/        欄位、核取方塊、登入註冊表單
├── components/Home/        首頁各區塊
├── components/Layout/      導覽、搜尋、行動選單、頁尾
├── components/Plan/        方案卡
├── composables/            輪播、表單驗證、SEO、會員與訂閱示範狀態
├── data/                   文章、首頁、方案與大事記資料
├── plugins/reveal.ts       捲動進場動畫指令 v-reveal
├── plugins/preload-images.ts 圖片預載指令 v-preload-images
└── pages/                  頁面與檔案路由
public/                     WebP 圖片、圖示與網站圖示
nuxt.config.ts              Nuxt 與 Tailwind Vite 整合
wrangler.jsonc              Cloudflare Pages 輸出目錄與執行環境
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

圖片使用 WebP、響應式來源及明確尺寸；首頁主視覺優先載入，其餘內容圖片延遲載入。頁籤與輪播區塊快捲進畫面時，會先把整組圖片載好，切換時不用再等。Nitro 於建置時預壓縮靜態資源。Noto Serif TC、Newsreader 可變字型與 Libertinus Sans 由 Fontsource 自行託管，依字元載入子集，建置時不依賴 Google Fonts。行動選單使用原生 dialog 處理焦點、Escape 及關閉後的焦點還原。輪播使用 CSS scroll snap，手機可直接滑動。系統設定為減少動態效果時，動畫與自動輪播會停用。

## 依賴維護

新增或更新套件時，一起提交 `package.json` 與 `package-lock.json`，並執行 `npm run verify`、`npm run generate` 與 `npm audit`。`npm ci` 只透過 `nuxt prepare` 產生型別，沒有本地依賴補丁或修補腳本。`allowScripts` 僅授權鎖檔中的 esbuild 安裝腳本。

- 保留 TypeScript 5.9：TypeScript 7.1.2 與目前 `vue-tsc` 3.4.5 的整合實測無法啟動，待相容後再升級。
- 兩項限定父套件版本的 `overrides` 將 `@mapbox/node-pre-gyp` 的 tar 升至 8.2.3、`readdir-glob` 的 minimatch 升至 11.0.28，以修復安全問題。父套件更新後需重新檢查並移除不再需要的覆寫。
- 2026-12-29 的 `npm audit` 回報 0 項漏洞。

## 展示範圍

登入、註冊、付款、折扣碼與聯絡表單只在瀏覽器檢查格式，沒有後端服務或實際收款，內容不會送出。年繳金額與日期為設計稿示範資料；月繳金額，以及設計稿沒有提供的文章標題、摘要與內文，是為了展示而編寫。

登入後只在 `sessionStorage` 保留帳號名稱，密碼與卡號不會儲存。

付款成功頁會透過 `useDemoSubscription` 更新 `sessionStorage` 的 `isSubscribed`，文章頁據此移除遮罩，同一分頁重新整理仍保留。瀏覽器停用儲存時，退回本次瀏覽的記憶體狀態。完整文章仍在前端，正式會員服務須由伺服器驗證身分、付款與內容存取權限。
