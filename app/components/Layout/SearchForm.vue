<script setup lang="ts">
defineProps<{ id: string }>();
const keyword = ref("");
const route = useRoute();

watch(
  () => route.query.q,
  (q) => {
    keyword.value = typeof q === "string" ? q : "";
  },
);
onMounted(() => {
  if (typeof route.query.q === "string") keyword.value = route.query.q;
});

function search() {
  const q = keyword.value.trim();
  return navigateTo({ path: "/articles", query: q ? { q } : {} });
}
</script>

<template>
  <form role="search" class="relative" @submit.prevent="search">
    <label :for="id" class="sr-only">搜尋文章</label>
    <input
      :id="id"
      v-model="keyword"
      type="search"
      name="q"
      placeholder="搜尋文章"
      class="search-input h-[46px] w-full rounded-full border border-neutral-200 bg-white pr-14 pl-5 text-fs-1 font-normal text-neutral-500 outline-1 outline-transparent transition duration-300 placeholder:text-neutral-300 hover:border-neutral-300 focus:border-accent-200 focus:outline-accent-200 lg:h-12 lg:w-[276px]"
    />
    <button
      type="submit"
      aria-label="搜尋"
      class="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-2 transition duration-300 hover:scale-110"
    >
      <img src="/icons/search.webp" alt="" width="24" height="24" />
    </button>
  </form>
</template>
