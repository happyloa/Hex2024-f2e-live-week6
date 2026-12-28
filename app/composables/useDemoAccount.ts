/** 示範登入狀態：只記住會員帳號，密碼不會離開表單，也不會被儲存 */
export function useDemoAccount() {
  const account = useState("demo-account", () => "");

  onMounted(() => {
    try {
      account.value = sessionStorage.getItem("demoAccount") ?? account.value;
    } catch {
      // Storage may be unavailable; keep the in-memory demo state.
    }
  });

  function save(name: string) {
    account.value = name;
    try {
      if (name) sessionStorage.setItem("demoAccount", name);
      else sessionStorage.removeItem("demoAccount");
    } catch {
      // The demo still works for this visit without persistence.
    }
  }

  return {
    account: readonly(account),
    login: (name: string) => save(name.trim()),
    logout: () => save(""),
  };
}
