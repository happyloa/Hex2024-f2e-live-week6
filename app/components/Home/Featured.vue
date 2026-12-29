<script setup lang="ts">
import { DESIGNED_ARTICLE, getArticle } from "~/data/articles";
import { featuredSlugs } from "~/data/home";

const articles = featuredSlugs.map(getArticle);
/** 桌面一次看得到兩張，補一張複製卡讓第五張也能捲到最前面 */
const slides = [...articles, ...articles.slice(0, 1)];
const track = useTemplateRef<HTMLElement>("track");
const { index, prev, next } = useCarousel(track, articles.length, {
  autoplay: 5000,
});
</script>

<template>
  <section
    aria-labelledby="featured-title"
    class="px-3 pt-12 pb-[47px] md:py-20"
  >
    <div
      class="mx-auto grid max-w-[1296px] gap-x-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:grid-cols-[392px_minmax(0,1fr)]"
    >
      <h2
        id="featured-title"
        class="mb-[22px] self-start text-h2-sm font-black text-neutral-500 md:text-h2"
      >
        精選文章
      </h2>
      <ul
        ref="track"
        v-preload-images
        class="carousel -mr-3 gap-6 md:row-span-2 md:mr-0 md:gap-12 md:pb-4"
      >
        <li
          v-for="(article, i) in slides"
          :key="i"
          :inert="i >= articles.length"
          class="w-[326px] max-w-[88vw] md:w-full xl:w-[calc((100%-48px)/2)]"
        >
          <!-- 設計稿的第一張卡片沒有「會員專屬」標籤 -->
          <ArticleCard
            :article="article"
            :hide-badge="article.slug === DESIGNED_ARTICLE"
          />
        </li>
      </ul>
      <div
        class="mt-[41px] flex items-center justify-between md:mt-0 md:flex-col md:items-start md:justify-end md:gap-8"
      >
        <p
          aria-live="polite"
          class="flex gap-2.5 font-newsreader text-fs-1 font-normal text-neutral-500"
        >
          <span>{{ index + 1 }}</span>
          <span class="text-neutral-300">/</span>
          <span>{{ articles.length }}</span>
        </p>
        <AtomCarouselControls label="精選文章" @prev="prev" @next="next" />
      </div>
    </div>
  </section>
</template>
