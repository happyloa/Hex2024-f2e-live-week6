/** 設定頁面標題與描述，格式與全站一致 */
export function usePageSeo(
  title: MaybeRefOrGetter<string>,
  description?: MaybeRefOrGetter<string | undefined>,
) {
  const fullTitle = () => `${toValue(title)} | 2024 切版直播班 - 內容訂閱網站`;
  useSeoMeta({
    title: fullTitle,
    ogTitle: fullTitle,
    ...(description && {
      description: () => toValue(description),
      ogDescription: () => toValue(description),
    }),
  });
}
