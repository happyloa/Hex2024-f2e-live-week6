<script setup lang="ts">
import {
  articles,
  DESIGNED_ARTICLE,
  formatDate,
  getArticle,
  tagPath,
} from "~/data/articles";

definePageMeta({
  key: (route) => route.path,
  middleware: (to) => {
    to.meta.banner = to.params.slug === "private-island-camping";
  },
});

const slug = String(useRoute().params.slug);
if (!articles.some((item) => item.slug === slug))
  throw createError({ statusCode: 404, statusMessage: "Not Found" });

const article = getArticle(slug);
const isDesigned = slug === DESIGNED_ARTICLE;
const { isSubscribed } = useDemoSubscription();
const isLocked = computed(
  () => Boolean(article.membersOnly) && !isSubscribed.value,
);

/** 先找同標籤、再找同主題，不足三篇時以最新文章補滿 */
const related = isDesigned
  ? ["weekend-camping", "urban-camping", "camping-with-pets"].map(getArticle)
  : articles
      .filter((item) => item.slug !== slug)
      .map((item) => ({
        item,
        score:
          item.tags.filter((tag) => article.tags.includes(tag)).length * 2 +
          Number(item.topic === article.topic),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ item }) => item);

usePageSeo(article.title, article.excerpt);
</script>

<template>
  <div>
    <div v-if="isDesigned" class="mx-auto max-w-[1320px] lg:px-3">
      <AtomPicture
        name="article/banner"
        alt="山坡草地上的兩頂帳篷，遠方是湖泊"
        :desktop="[1296, 454]"
        :mobile="[375, 240]"
        eager
        class="h-[240px] w-full object-cover sm:h-[454px] lg:rounded-sm"
      />
    </div>
    <div class="px-3 pt-[54px] pb-[60px] md:pt-20 md:pb-[100px]">
      <article class="mx-auto max-w-[856px]">
        <AtomBreadcrumb
          :items="[
            { title: '所有文章', to: '/articles' },
            { title: article.title },
          ]"
          class="mb-[19px] md:mb-8"
        />
        <h1
          class="mb-2 text-h2-sm font-black text-neutral-500 md:mb-4 md:text-h1"
        >
          {{ article.title }}
        </h1>
        <time
          :datetime="article.date"
          class="mb-7 block text-fs-1 font-medium text-neutral-300 md:mb-[42px] md:text-h6 md:font-bold"
          >{{ formatDate(article.date) }}</time
        >
        <div
          class="relative"
          :class="
            isLocked &&
            'mb-8 max-h-[553px] overflow-hidden md:mb-[50px] md:max-h-[604px]'
          "
        >
          <div
            class="flex flex-col gap-[23.5px] text-fs-1 text-neutral-500 md:gap-10"
            :class="isLocked && 'max-md:text-[#09090b]'"
            :inert="isLocked"
          >
            <ArticlePrivateIsland v-if="isDesigned" />
            <template v-else>
              <p class="text-neutral-400">{{ article.excerpt }}</p>
              <img
                v-bind="
                  imageSource(article.image, '(min-width: 640px) 404px, 100vw')
                "
                alt=""
                width="404"
                height="232"
                class="w-full rounded-sm object-cover sm:max-w-[404px]"
              />
              <p v-for="paragraph in article.body" :key="paragraph">
                {{ paragraph }}
              </p>
            </template>
            <ul class="flex flex-wrap gap-4 py-2 text-h6">
              <li v-for="tag in article.tags" :key="tag">
                <AtomTag :to="tagPath(tag)">#{{ tag }}</AtomTag>
              </li>
            </ul>
          </div>
          <div
            v-if="isLocked"
            class="pointer-events-none absolute inset-x-0 top-0 -bottom-2.5 bg-linear-to-t/srgb from-white to-transparent md:-bottom-2"
          />
        </div>
        <div
          v-if="isLocked"
          class="flex flex-col items-center gap-2.5 md:gap-4"
        >
          <p
            class="text-center text-h6 leading-6 font-bold text-neutral-500 md:leading-[19px]"
          >
            本篇為會員專屬文章<span class="max-md:hidden">，</span
            ><br class="md:hidden" />馬上訂閱瀏覽所有內容！
          </p>
          <AtomButton
            text="我要訂閱"
            to="/plans"
            has-icon
            class="max-md:mb-0! md:px-[25px]!"
          />
        </div>
      </article>
    </div>
    <ArticleRelated
      :class="!isLocked && 'max-sm:mt-px'"
      :articles="related"
      :first-mobile-title="isDesigned ? article.title : undefined"
      :crop-first="isDesigned && isLocked"
    />
  </div>
</template>
