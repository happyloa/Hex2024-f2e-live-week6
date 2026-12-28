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
  // 舊版文章網址
  routeRules: {
    "/article": {
      redirect: { to: "/articles/private-island-camping", statusCode: 301 },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    compressPublicAssets: true,
  },
});
