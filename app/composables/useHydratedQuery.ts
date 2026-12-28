/**
 * 讀取網址參數。`nuxt generate` 的靜態頁在建置時沒有參數，
 * 所以等掛載後才套用，避免 hydration 不一致；SSR 則直接使用。
 */
export function useHydratedQuery() {
  const route = useRoute();
  const ready = ref(!useNuxtApp().payload.prerenderedAt);
  onMounted(() => {
    ready.value = true;
  });

  return computed<Record<string, string>>(() => {
    if (!ready.value) return {};
    return Object.fromEntries(
      Object.entries(route.query).map(([key, value]) => [
        key,
        String((Array.isArray(value) ? value[0] : value) ?? ""),
      ]),
    );
  });
}
