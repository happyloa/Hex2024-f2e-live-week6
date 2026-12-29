<script setup lang="ts">
import { articlePath, getArticle } from "~/data/articles";
import { proposals } from "~/data/home";

const items = proposals.map((item) => ({
  ...item,
  article: getArticle(item.slug),
}));
</script>

<template>
  <section class="bg-primary-200 pt-12 pb-[43px] md:py-20">
    <div
      class="mx-auto flex max-w-[1320px] flex-col gap-12 px-3 xl:flex-row xl:items-center xl:justify-between"
    >
      <div
        class="flex flex-col items-center text-center xl:items-start xl:text-left"
      >
        <p
          class="mb-[15px] text-h6 font-bold text-neutral-400 md:relative md:top-px md:mb-4 md:text-h5 md:font-black"
        >
          今天又不知道要去哪裡了嗎？
        </p>
        <h2
          class="mb-5 text-h2-sm leading-9 font-black text-neutral-500 md:mb-9 md:text-h2 md:leading-[1.2] xl:whitespace-nowrap"
        >
          <span
            class="relative -top-[3px] font-humanist text-[1.05em] leading-none font-bold md:top-0 md:mr-[11px]"
            >Vivre</span
          >
          <br class="md:hidden" />給你意想不到<span class="max-md:hidden"
            >的</span
          >生活風格提案
        </h2>
        <AtomButton text="馬上訂閱" to="/plans" has-icon />
      </div>
      <ul
        v-preload-images
        class="carousel -mr-3 gap-6 pt-4 xl:mr-0 xl:grid xl:grid-flow-col xl:grid-rows-2 xl:gap-y-10 xl:overflow-visible xl:pb-16"
      >
        <li
          v-for="(item, i) in items"
          :key="item.slug"
          class="w-[308px] xl:w-[306px]"
          :class="
            i < 2 ? 'xl:translate-y-16' : i === 3 && 'xl:-translate-y-[3px]'
          "
        >
          <NuxtLink
            :to="articlePath(item.slug)"
            class="group relative block h-[236px] text-h6 font-bold"
          >
            <span
              class="absolute -top-4 left-4 z-10 flex items-center gap-2 rounded-sm bg-white py-2 pr-[calc(0.75rem-0.1em)] pl-3 leading-5 text-accent-300 outline -outline-offset-1 outline-accent-100"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
              >
                <path
                  d="M11.596 8.697 5.233 12.39c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.803.803 0 0 1 0 1.393"
                  fill="currentColor"
                />
              </svg>
              {{ item.label }}
            </span>
            <span class="relative block size-full overflow-hidden rounded-t">
              <img
                v-bind="imageSource(item.image, '306px')"
                alt=""
                width="306"
                height="236"
                loading="lazy"
                decoding="async"
                class="size-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span
                class="absolute inset-0 bg-neutral-600/40 opacity-0 transition duration-500 group-hover:opacity-100"
              />
            </span>
            <span
              class="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t/srgb from-neutral-600 to-transparent p-3 text-primary-100"
            >
              <h3>{{ item.article.title }}</h3>
              <AtomArrow
                class="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
