<script setup lang="ts">
import { articles, topics } from "~/data/articles";

const PAGE_SIZE = 9;
const query = useHydratedQuery();
const visible = ref(PAGE_SIZE);

const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const results = computed(() => {
  const { q = "", topic, tag, member } = query.value;
  const keyword = q.trim().toLowerCase();
  return sorted.filter(
    (article) =>
      (!topic || article.topic === topic) &&
      (!tag || article.tags.includes(tag)) &&
      (!member || article.membersOnly) &&
      (!keyword ||
        [article.title, article.excerpt, article.topic, ...article.tags]
          .join(" ")
          .toLowerCase()
          .includes(keyword)),
  );
});
watch(query, () => {
  visible.value = PAGE_SIZE;
});

/** 目前套用、但不在主題列上的條件 */
const filters = computed(() => {
  const { q, tag, member } = query.value;
  return [
    q && { key: "q", label: `「${q}」` },
    tag && { key: "tag", label: `#${tag}` },
    member && { key: "member", label: "會員專屬" },
  ].filter((item) => Boolean(item)) as { key: string; label: string }[];
});
const without = (key: string) => ({
  path: "/articles",
  query: Object.fromEntries(
    Object.entries(query.value).filter(([name]) => name !== key),
  ),
});
const withTopic = (topic?: string) => ({
  path: "/articles",
  query: { ...without("topic").query, ...(topic && { topic }) },
});

const topicOptions = [
  { label: "全部", value: undefined },
  ...topics.map(({ name }) => ({ label: name, value: name })),
];

usePageSeo(
  "所有文章",
  "依主題、標籤或關鍵字瀏覽 Vivre 的旅行、美食、設計與生活文章。",
);
</script>

<template>
  <section class="px-3 pt-[30px] pb-[60px] md:py-[100px]">
    <div class="mx-auto max-w-[1296px]">
      <AtomBreadcrumb
        :items="[{ title: '所有文章' }]"
        class="mb-[23px] md:mb-8"
      />
      <h1
        class="mb-10 text-h1-sm font-black text-neutral-500 md:mb-[60px] md:text-h1"
      >
        所有文章
      </h1>

      <nav aria-label="文章主題" class="mb-6 md:mb-10">
        <ul class="carousel -mx-3 gap-2 px-3 sm:flex-wrap md:gap-3">
          <li v-for="option in topicOptions" :key="option.label">
            <NuxtLink
              :to="withTopic(option.value)"
              :aria-current="
                (query.topic || undefined) === option.value ? 'true' : undefined
              "
              class="block px-4 py-3 text-h6 font-bold whitespace-nowrap transition duration-300"
              :class="
                (query.topic || undefined) === option.value
                  ? 'bg-accent-200 text-white'
                  : 'text-neutral-400 hover:bg-accent-100 hover:text-accent-300'
              "
              >{{ option.label }}</NuxtLink
            >
          </li>
        </ul>
      </nav>

      <div
        class="mb-6 flex flex-wrap items-center gap-3 border-b border-neutral-200 pb-6 text-fs-1 text-neutral-400 md:mb-10"
      >
        <p role="status">共 {{ results.length }} 篇文章</p>
        <NuxtLink
          v-for="filter in filters"
          :key="filter.key"
          :to="without(filter.key)"
          :aria-label="`移除篩選條件 ${filter.label}`"
          class="flex items-center gap-2 rounded-sm bg-primary-300 px-2 py-1 text-h6 font-bold text-primary transition duration-300 hover:bg-primary hover:text-white"
          >{{ filter.label }}<span aria-hidden="true">×</span></NuxtLink
        >
      </div>

      <ul
        v-if="results.length"
        class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-[60px]"
      >
        <li
          v-for="(article, i) in results.slice(0, visible)"
          :key="article.slug"
          v-reveal="(i % 3) * 80"
        >
          <ArticleCard :article="article" heading="h2" />
        </li>
      </ul>
      <div v-else class="flex flex-col items-center py-10 text-center md:py-20">
        <h2 class="mb-4 text-h2-sm font-black text-neutral-500 md:text-h2">
          沒有符合條件的文章
        </h2>
        <p class="mb-10 text-fs-1 text-neutral-400">
          換個關鍵字試試，或清除條件看全部文章。
        </p>
        <AtomButton text="看全部文章" to="/articles" has-icon />
      </div>

      <div
        v-if="results.length > visible"
        class="mt-[60px] flex justify-center"
      >
        <AtomButton
          intent="gray"
          text="載入更多"
          @click="visible += PAGE_SIZE"
        />
      </div>
    </div>
  </section>
</template>
