type Rule = (value: string) => string | undefined;

export const required =
  (label: string): Rule =>
  (value) =>
    value.trim() ? undefined : `請輸入${label}`;

export const pattern =
  (regex: RegExp, message: string): Rule =>
  (value) =>
    regex.test(value.trim()) ? undefined : message;

export const minLength =
  (length: number, label: string): Rule =>
  (value) =>
    value.length >= length ? undefined : `${label}至少需要 ${length} 個字元`;

export const emailRule = pattern(
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  "電子信箱格式不正確",
);

/** 送出時檢查全部欄位；欄位有錯後，修改內容會即時重新檢查 */
export function useFormErrors<K extends string>(
  form: Record<K, string>,
  rules: Record<K, Rule[]>,
) {
  const errors = reactive({}) as Record<K, string | undefined>;
  const keys = Object.keys(rules) as K[];

  const check = (key: K) => {
    let message: string | undefined;
    for (const rule of rules[key]) {
      message = rule(form[key]);
      if (message) break;
    }
    (errors as Record<string, string | undefined>)[key] = message;
    return message;
  };

  for (const key of keys)
    watch(
      () => form[key],
      () => errors[key] && check(key),
    );

  /** 回傳是否通過；沒通過時把焦點移到第一個錯誤欄位 */
  function validate() {
    const invalid = keys.filter((key) => check(key));
    if (invalid[0])
      nextTick(() => document.getElementById(invalid[0]!)?.focus());
    return invalid.length === 0;
  }

  return { errors, validate };
}
