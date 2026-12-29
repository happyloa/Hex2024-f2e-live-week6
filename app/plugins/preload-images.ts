/**
 * v-preload-images：區塊快要捲進畫面時，先把裡面所有圖片載好，
 * 切換頁籤或輪播時就不用等圖。還沒渲染出來的圖片以陣列傳入。
 * 隱藏中的版面（例如手機看不到的桌面版）不會觸發，不會多下載。
 */
import type { ImageSource } from "~/utils/images";

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined;
  const sources = new WeakMap<Element, ImageSource[]>();
  /** 保留參照，圖片才會留在記憶體快取，切換時直接顯示 */
  const loaded = new Map<string, HTMLImageElement>();

  function preload(el: Element) {
    for (const image of el.querySelectorAll("img")) image.loading = "eager";
    for (const { sizes, srcset, src } of sources.get(el) ?? []) {
      if (loaded.has(src)) continue;
      const image = new Image();
      // 和 <img> 用同樣的 sizes 與 srcset，才會挑到同一個檔案
      image.sizes = sizes;
      image.srcset = srcset;
      image.src = src;
      // 先解碼，換上時才不會閃一下；載入失敗就交給畫面上的 <img> 處理
      image.decode().catch(() => loaded.delete(src));
      loaded.set(src, image);
    }
  }

  nuxtApp.vueApp.directive<HTMLElement, ImageSource[] | undefined>(
    "preload-images",
    {
      getSSRProps: () => ({}),
      mounted(el, { value }) {
        observer ??= new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              preload(entry.target);
              observer?.unobserve(entry.target);
            }
          },
          { rootMargin: "100% 0px" },
        );
        if (value) sources.set(el, value);
        observer.observe(el);
      },
      unmounted: (el) => observer?.unobserve(el),
    },
  );
});
