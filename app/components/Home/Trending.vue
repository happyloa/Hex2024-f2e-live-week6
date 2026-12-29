<script setup lang="ts">
import { articlePath, getArticle, tagPath } from "~/data/articles";
import { trendingTabs } from "~/data/home";

const tabs = trendingTabs.map((tab) => ({
  ...tab,
  articles: tab.slugs.map(getArticle),
}));
/** 第一組是直式圖，其他橫式圖填滿 232px 高時會寬到 430px */
const panelImage = (image: ImageName) =>
  imageSource(image, image.startsWith("desktop/home/hots") ? "212px" : "430px");
const images = tabs.flatMap((tab) => tab.images.map(panelImage));
const active = ref(0);
const current = computed(() => tabs[active.value]!);

/** 頁籤列的方向鍵操作（WAI-ARIA tabs pattern） */
function onKeydown(event: KeyboardEvent) {
  const moves: Record<string, number> = {
    ArrowDown: active.value + 1,
    ArrowUp: active.value - 1,
    Home: 0,
    End: tabs.length - 1,
  };
  const target = moves[event.key];
  if (target === undefined) return;
  event.preventDefault();
  active.value = (target + tabs.length) % tabs.length;
  document.getElementById(`trending-tab-${active.value}`)?.focus();
}
</script>

<template>
  <section
    aria-labelledby="trending-title"
    class="px-3 pt-[49px] pb-[47px] md:py-20"
  >
    <div class="mx-auto max-w-[1296px]">
      <h2
        id="trending-title"
        class="mb-6 text-h2-sm font-black text-neutral-500 md:mb-10 md:text-h2"
      >
        大家都在看
      </h2>

      <!-- 桌面版：頁籤 -->
      <div
        v-preload-images="images"
        class="hidden grid-cols-[306px_minmax(0,1fr)] gap-6 xl:grid"
      >
        <div
          role="tablist"
          aria-label="大家都在看主題"
          aria-orientation="vertical"
          class="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-[0_2px_8px_0_#6E6B6714]"
          @keydown="onKeydown"
        >
          <button
            v-for="(tab, i) in tabs"
            :id="`trending-tab-${i}`"
            :key="tab.title"
            type="button"
            role="tab"
            aria-controls="trending-panel"
            :aria-selected="active === i"
            :tabindex="active === i ? 0 : -1"
            class="flex h-14 cursor-pointer items-center rounded-sm px-6 text-h5 font-black transition duration-300"
            :class="
              active === i
                ? 'bg-accent-100 text-neutral-600'
                : 'text-neutral-600 hover:text-accent-200'
            "
            @click="active = i"
          >
            <span aria-hidden="true" class="w-[22px] pl-1 text-left">·</span
            >{{ tab.title }}
          </button>
        </div>
        <div
          id="trending-panel"
          role="tabpanel"
          :aria-labelledby="`trending-tab-${active}`"
          class="rounded-xl bg-white px-10 pt-[42px] pb-10"
        >
          <Transition name="fade" mode="out-in">
            <div :key="active">
              <div class="mb-[15px] p-6">
                <h3 class="mb-6 text-h4 font-black text-accent-200">
                  {{ current.title }}
                </h3>
                <ul
                  class="flex flex-col gap-5 text-h6 font-bold text-neutral-500"
                >
                  <li v-for="article in current.articles" :key="article.slug">
                    <NuxtLink
                      :to="articlePath(article.slug)"
                      class="flex leading-5 transition duration-300 hover:translate-x-1 hover:text-accent-200"
                      ><span aria-hidden="true" class="list-bar" />{{
                        article.title
                      }}</NuxtLink
                    >
                  </li>
                </ul>
              </div>
              <div
                class="mx-auto mb-[18px] flex h-[232px] max-w-[856px] gap-1 overflow-hidden rounded-[20px]"
              >
                <div
                  v-for="image in current.images"
                  :key="image"
                  class="flex-1 overflow-hidden rounded-sm"
                >
                  <img
                    v-bind="panelImage(image)"
                    alt=""
                    width="212"
                    height="232"
                    loading="lazy"
                    class="size-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div class="flex items-center justify-between p-6">
                <ul class="flex gap-4 text-h6">
                  <li v-for="tag in current.tags" :key="tag">
                    <AtomTag :to="tagPath(tag)">#{{ tag }}</AtomTag>
                  </li>
                </ul>
                <AtomMoreLink
                  :to="tagPath(current.tags[0]!)"
                  :label="current.title"
                  has-icon
                  class="py-2 text-xl leading-6"
                />
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- 手機與平板：橫向滑動卡片 -->
      <ul v-preload-images class="carousel -mr-3 gap-6 pb-2 xl:hidden">
        <li v-for="tab in tabs" :key="tab.title" class="w-[327px] max-w-[88vw]">
          <article
            class="rounded-xl bg-white p-4 shadow-[0_2px_8px_0_#6E6B6714]"
          >
            <h3 class="mb-3 text-h4-sm font-black text-accent-200">
              {{ tab.title }}
            </h3>
            <ul
              class="mb-[13px] flex flex-col gap-2 text-fs-1 text-neutral-500"
            >
              <li v-for="article in tab.articles" :key="article.slug">
                <NuxtLink
                  :to="articlePath(article.slug)"
                  class="flex transition duration-300 hover:text-accent-200"
                  ><span aria-hidden="true" class="list-bar" /><span
                    class="truncate"
                    >{{ article.title }}</span
                  ></NuxtLink
                >
              </li>
            </ul>
            <img
              v-bind="imageSource(tab.mobileImage, '295px')"
              alt=""
              width="292"
              height="157"
              loading="lazy"
              decoding="async"
              class="mb-6 h-[158px] w-full rounded-sm object-cover"
            />
            <ul class="mb-4 flex gap-2.5 text-xs leading-5 tracking-widest">
              <li v-for="tag in tab.tags" :key="tag">
                <AtomTag :to="tagPath(tag)">#{{ tag }}</AtomTag>
              </li>
            </ul>
            <AtomMoreLink
              :to="tagPath(tab.tags[0]!)"
              :label="tab.title"
              has-icon
              class="justify-center pt-4 pb-1 text-h6"
            />
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
