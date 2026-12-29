/**
 * 正式版字型只含網站用到的字（見 modules/subset-fonts.ts）。
 * 使用者開始輸入，或畫面會顯示先前輸入的內容時，才載入完整的 Noto Serif TC。
 */
export default defineNuxtPlugin(() => {
  if (import.meta.dev) return;

  const load = () => {
    removeEventListener("focusin", onFocus);
    import("@fontsource-variable/noto-serif-tc/wght.css");
  };
  const onFocus = ({ target }: FocusEvent) => {
    if (target instanceof HTMLElement && target.matches("input, textarea"))
      load();
  };
  addEventListener("focusin", onFocus);

  let hasAccount = false;
  try {
    hasAccount = Boolean(sessionStorage.getItem("demoAccount"));
  } catch {
    // Storage may be unavailable; the font still loads on focus.
  }
  if (hasAccount || new URLSearchParams(location.search).has("q")) load();
});
