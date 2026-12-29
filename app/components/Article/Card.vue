<script setup lang="ts">
import { articlePath, mobileImage, type Article } from "~/data/articles";

/** 直式文章卡：首頁精選與文章列表共用 */
const { heading = "h3", hideBadge = false } = defineProps<{
  article: Article;
  heading?: "h2" | "h3";
  hideBadge?: boolean;
}>();

/** 卡片在手機幾乎滿版，平板兩欄 */
const sizes = "(min-width: 1280px) 404px, (min-width: 640px) 50vw, 100vw";
</script>

<template>
  <article class="group/card flex h-full flex-col border-b border-neutral-500">
    <NuxtLink
      :to="articlePath(article.slug)"
      tabindex="-1"
      aria-hidden="true"
      class="mb-6 block overflow-hidden rounded-sm"
    >
      <picture>
        <source
          v-if="mobileImage(article.image)"
          media="(max-width: 639px)"
          :srcset="imageSrcset(mobileImage(article.image)!)"
          sizes="100vw"
        />
        <img
          v-bind="imageSource(article.image, sizes)"
          alt=""
          width="404"
          height="200"
          loading="lazy"
          decoding="async"
          class="h-[194px] w-full object-cover transition duration-500 group-hover/card:scale-105 group-hover/card:opacity-70 md:h-[192px]"
        />
      </picture>
    </NuxtLink>
    <component
      :is="heading"
      class="mb-2 text-h4-sm font-black text-neutral-500 md:text-h5"
    >
      <NuxtLink
        :to="articlePath(article.slug)"
        class="transition duration-300 hover:text-accent-200"
        >{{ article.title }}</NuxtLink
      >
    </component>
    <p class="mr-1 mb-6 line-clamp-4 text-fs-1 text-neutral-400 md:-mr-1">
      {{ article.excerpt }}
    </p>
    <div class="mt-auto flex items-center justify-between pb-[22px] md:pb-6">
      <AtomMoreLink
        :to="articlePath(article.slug)"
        :label="article.title"
        text="Read More"
        class="py-2 text-xl leading-6"
      />
      <AtomTag
        v-if="article.membersOnly && !hideBadge"
        :to="{ path: '/articles', query: { member: '1' } }"
        class="text-h6"
        >會員專屬</AtomTag
      >
    </div>
  </article>
</template>
