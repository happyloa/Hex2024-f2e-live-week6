<script setup lang="ts">
import { articlePath, getArticle, tagPath } from "~/data/articles";
import { tasteColumns } from "~/data/home";

const columns = tasteColumns.map((column) => ({
  ...column,
  articles: column.slugs.map(getArticle),
}));
/** 桌面一次顯示三欄，接上前兩欄的複製項目即可循環 */
const slides = [...columns, ...columns.slice(0, 2)];
const track = useTemplateRef<HTMLElement>("track");
const { prev, next } = useCarousel(track, columns.length);
</script>

<template>
  <section aria-labelledby="taste-title" class="px-3 py-12 md:py-20">
    <div class="mx-auto max-w-[1296px]">
      <div class="mb-6 flex items-center justify-between md:mb-[41px]">
        <h2
          id="taste-title"
          class="text-h2-sm font-black text-neutral-500 md:text-h2"
        >
          品味生活
        </h2>
        <AtomCarouselControls
          label="品味生活分類"
          class="hidden md:flex"
          @prev="prev"
          @next="next"
        />
      </div>
      <ul
        ref="track"
        v-preload-images
        class="carousel flex-col gap-6 overflow-visible md:flex-row md:overflow-x-auto"
      >
        <li
          v-for="(column, i) in slides"
          :key="i"
          :inert="i >= columns.length"
          class="w-full md:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/3)]"
          :class="i >= columns.length && 'hidden md:block'"
        >
          <article class="group/card flex h-full flex-col">
            <h3
              class="mb-6 text-h1 font-black text-primary md:mb-9 md:text-[3.25rem] md:leading-[75px]"
            >
              {{ column.title }}.
            </h3>
            <div
              class="-mt-px mb-[26px] overflow-hidden rounded-sm md:mt-0 md:mb-9"
            >
              <AtomPicture
                :name="column.image"
                :alt="column.alt"
                :desktop="[392, 232]"
                :mobile="[351, 192]"
                sizes="(min-width: 1280px) 416px, 50vw"
                class="h-[193px] w-full object-cover transition duration-500 group-hover/card:scale-105 md:h-[194px]"
              />
            </div>
            <ul
              class="mb-6 flex flex-col gap-5 text-h6 font-bold text-neutral-500 md:mb-[35px] md:text-h5 md:font-black"
            >
              <li v-for="article in column.articles" :key="article.slug">
                <NuxtLink
                  :to="articlePath(article.slug)"
                  class="flex transition duration-300 hover:translate-x-1 hover:text-accent-200"
                  ><span aria-hidden="true" class="list-bar" /><span
                    class="max-md:truncate"
                    >{{ article.title }}</span
                  ></NuxtLink
                >
              </li>
            </ul>
            <AtomMoreLink
              :to="tagPath(column.tag)"
              :label="`品味生活－${column.title}`"
              has-icon
              class="mt-auto justify-center py-2 text-h6 md:py-2 md:text-xl md:leading-6"
            />
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
