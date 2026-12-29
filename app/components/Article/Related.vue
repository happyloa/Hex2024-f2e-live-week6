<script setup lang="ts">
import { articlePath, mobileImage, type Article } from "~/data/articles";

defineProps<{
  articles: Article[];
  /** 設計稿手機版第一張卡片的標題與桌面版不同 */
  firstMobileTitle?: string;
  /** 設計稿上鎖狀態的手機版，第一張圖放大並靠左裁切 */
  cropFirst?: boolean;
}>();
</script>

<template>
  <section aria-labelledby="related-title" class="px-3 pb-[35px] md:pb-[98px]">
    <div class="mx-auto max-w-[856px]">
      <h2
        id="related-title"
        class="mb-5 text-h2-sm font-black text-neutral-500 md:mb-10 md:text-h2"
      >
        延伸閱讀
      </h2>
      <ul
        v-preload-images
        class="carousel -mr-3 items-start gap-6 sm:mr-0 sm:flex-col sm:items-stretch sm:gap-10 sm:overflow-visible"
      >
        <li
          v-for="(article, i) in articles"
          :key="article.slug"
          class="w-[325px] max-w-[88vw] sm:w-auto sm:max-w-none sm:last:-mt-0.5"
        >
          <article
            class="group/card flex h-full flex-col gap-[15px] border-b border-[#e9ecef] pb-6 sm:flex-row sm:gap-6"
          >
            <NuxtLink
              :to="articlePath(article.slug)"
              tabindex="-1"
              aria-hidden="true"
              class="shrink-0 overflow-hidden rounded-sm max-sm:h-[200px] sm:w-[196px]"
              :class="cropFirst && i === 0 && 'max-sm:rounded-r-none'"
            >
              <picture class="block">
                <source
                  v-if="mobileImage(article.image)"
                  media="(max-width: 639px)"
                  :srcset="imageSrcset(mobileImage(article.image)!)"
                  sizes="351px"
                />
                <img
                  v-bind="imageSource(article.image, '300px')"
                  alt=""
                  width="196"
                  height="147"
                  loading="lazy"
                  decoding="async"
                  class="h-[200px] w-full object-cover transition duration-500 group-hover/card:scale-105 sm:h-[147px]"
                  :class="
                    cropFirst &&
                    i === 0 &&
                    'max-sm:-mt-[18px] max-sm:h-[234px] max-sm:w-[351px] max-sm:max-w-none'
                  "
                />
              </picture>
            </NuxtLink>
            <div class="flex grow flex-col">
              <h3
                class="mb-2 text-h4-sm font-black text-neutral-500 md:text-h5"
              >
                <NuxtLink
                  :to="articlePath(article.slug)"
                  class="transition duration-300 hover:text-accent-200"
                  ><template v-if="firstMobileTitle && i === 0"
                    ><span class="sm:hidden">{{ firstMobileTitle }}</span
                    ><span class="max-sm:hidden">{{
                      article.title
                    }}</span></template
                  ><template v-else>{{ article.title }}</template></NuxtLink
                >
              </h3>
              <p
                class="-mr-0.5 mb-3 line-clamp-4 text-fs-1 text-neutral-400 sm:mr-0 sm:line-clamp-2"
              >
                {{ article.excerpt }}
              </p>
              <AtomMoreLink
                :to="articlePath(article.slug)"
                :label="article.title"
                text="Read More"
                class="mt-auto self-end py-2 text-xl leading-6 sm:mt-0"
              />
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
