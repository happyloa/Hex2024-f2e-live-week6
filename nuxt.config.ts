import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-10-08",
  devtools: { enabled: true },

  // 網站 meta 設定
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      title: "2024 切版直播班 - 內容訂閱網站",
      htmlAttrs: {
        lang: "zh-Hant",
      },
      meta: [
        {
          name: "description",
          content: `vivre 這個品牌名稱源自法語,意為"生活"、"活著"。它象徵著我們對於高品質生活的熱愛與追求。vivre 旨在成為一個分享美好生活體驗、發掘生活質感的平台。`,
        },
        { property: "og:title", content: "2024 切版直播班 - 內容訂閱網站" },
        {
          property: "og:description",
          content: `vivre 這個品牌名稱源自法語,意為"生活"、"活著"。它象徵著我們對於高品質生活的熱愛與追求。vivre 旨在成為一個分享美好生活體驗、發掘生活質感的平台。`,
        },
        {
          property: "og:image",
          content: "/ogImage.webp",
        },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "zh_TW" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:image",
          content: "/ogImage.webp",
        },
      ],
    },
  },
  css: ["~/assets/css/main.css"],
  routeRules: {
    // 圖片檔名沒有雜湊，讓瀏覽器先用快取，過期後在背景更新
    "/images/**": {
      headers: {
        "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
    "/icons/**": {
      headers: {
        "cache-control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    },
    // 舊版文章網址
    "/article": {
      redirect: { to: "/articles/private-island-camping", statusCode: 301 },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // 內容都是固定的，建置時先產生所有頁面，由 Cloudflare Pages 直接提供
  nitro: {
    preset: "cloudflare_pages_static",
    // 預先產生時會優先採用這個目錄的檔案；不指定的話會讀到 .output 裡的舊頁面
    output: { publicDir: "dist" },
    prerender: {
      autoSubfolderIndex: false,
      failOnError: true,
      // 爬蟲只會跟著不帶參數的連結走，其餘頁面要列出來
      routes: ["/", "/member", "/plans/payment", "/plans/payment/completed"],
    },
  },
});
