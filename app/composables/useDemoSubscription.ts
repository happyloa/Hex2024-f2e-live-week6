export function useDemoSubscription() {
  const isSubscribed = useState("demo-subscription", () => false);

  onMounted(() => {
    try {
      isSubscribed.value =
        isSubscribed.value || sessionStorage.getItem("isSubscribed") === "true";
    } catch {
      // Storage may be unavailable; keep the in-memory demo state.
    }
  });

  function save(value: boolean) {
    isSubscribed.value = value;
    try {
      sessionStorage.setItem("isSubscribed", String(value));
    } catch {
      // The demo still works for this visit without persistence.
    }
  }

  return {
    isSubscribed: readonly(isSubscribed),
    subscribe: () => save(true),
    unsubscribe: () => save(false),
  };
}
