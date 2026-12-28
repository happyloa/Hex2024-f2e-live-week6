import type { ShallowRef } from "vue";

/**
 * 以原生 scroll-snap 為底的輪播。
 * 軌道後面需接上「可視張數 − 1」個複製項目，最後一張才捲得到起點。
 */
export function useCarousel(
  track: Readonly<ShallowRef<HTMLElement | null>>,
  count: number,
  { autoplay = 0 } = {},
) {
  const index = ref(0);
  let target = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const step = () => {
    const [first, second] = Array.from(track.value?.children ?? []);
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement))
      return 0;
    return second.offsetLeft - first.offsetLeft;
  };
  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function go(next: number) {
    target = (next + count) % count;
    track.value?.scrollTo({
      left: target * step(),
      behavior: reduceMotion() ? "auto" : "smooth",
    });
  }

  function onScroll() {
    const size = step();
    if (!track.value || !size) return;
    index.value = Math.min(
      count - 1,
      Math.round(track.value.scrollLeft / size),
    );
  }

  function onScrollEnd() {
    target = index.value;
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
  }

  onMounted(() => {
    const el = track.value;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("scrollend", onScrollEnd);
    onBeforeUnmount(() => {
      stop();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("scrollend", onScrollEnd);
    });

    if (!autoplay || reduceMotion()) return;
    // 使用者一碰就停，不再自動捲走正在看的內容
    let interacted = false;
    const cancel = () => {
      interacted = true;
      stop();
    };
    for (const event of ["pointerdown", "pointerenter", "wheel", "focusin"])
      el.addEventListener(event, cancel, { once: true, passive: true });

    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (entry?.isIntersecting && !interacted)
        timer = setInterval(() => go(target + 1), autoplay);
    });
    observer.observe(el);
    onBeforeUnmount(() => observer.disconnect());
  });

  const move = (offset: number) => {
    stop();
    go(target + offset);
  };

  return { index, prev: () => move(-1), next: () => move(1) };
}
