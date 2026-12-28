/**
 * v-reveal：元素捲進畫面時淡入上移，可帶毫秒數做錯落效果。
 * 只在掛載後才藏起畫面外的元素，沒有 JavaScript 或使用者偏好減少動態時內容照常顯示。
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined;

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>("reveal", {
    getSSRProps: () => ({}),
    mounted(el, { value }) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      observer ??= new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("reveal-in");
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      if (value) el.style.setProperty("--reveal-delay", `${value}ms`);
      el.classList.add("reveal");
      observer.observe(el);
    },
    unmounted: (el) => observer?.unobserve(el),
  });
});
