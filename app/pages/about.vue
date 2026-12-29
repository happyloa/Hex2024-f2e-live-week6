<script setup lang="ts">
import { timeline } from "~/data/timeline";

definePageMeta({ banner: true });
usePageSeo("關於我們");

const values = [
  "熱愛生活,好奇心永存",
  "品味獨具,講究生活質感",
  "分享真實生活,啟發生活靈感",
  "推廣慢生活哲學,注重內在修為",
];
</script>

<template>
  <div>
    <div class="mx-auto max-w-[1320px] lg:px-3">
      <AtomPicture
        name="about/banner"
        alt="種滿植物的溫室餐廳"
        :desktop="[1296, 621]"
        :mobile="[375, 240]"
        sizes="(min-width: 1320px) 1296px, max(100vw, 948px)"
        eager
        class="h-[240px] w-full object-cover sm:h-[454px]"
      />
    </div>

    <section class="pt-[38px] pb-10 md:py-20">
      <div class="mx-auto max-w-[1320px] xl:px-3">
        <AtomBreadcrumb
          :items="[{ title: '關於我們' }]"
          class="mb-4 px-3 md:mb-8 xl:px-0"
        />
        <h1
          class="mb-[39px] px-3 text-h2-sm font-black text-neutral-500 md:mb-20 md:text-h1 xl:px-0"
        >
          關於我們
        </h1>
        <article
          v-reveal
          class="mb-[22px] flex flex-col gap-6 md:mb-[60px] lg:flex-row lg:items-start"
        >
          <AtomPicture
            name="about/about-1"
            alt="窗台上的紅色抱枕、書本與蠟燭"
            :desktop="[636, 390]"
            :mobile="[375, 200]"
            sizes="(min-width: 1024px) 636px, 100vw"
            class="h-[200px] w-full object-cover sm:h-[390px] lg:w-[49.075%] lg:rounded-lg"
          />
          <div class="flex-1 px-6 md:px-10">
            <h2
              class="mb-3 font-newsreader text-2xl leading-[30px] font-bold tracking-widest text-neutral-600 md:mb-[15px] md:text-[2rem] md:leading-[38px]"
            >
              Vivre
            </h2>
            <p class="mb-5 text-fs-1 text-neutral-400 md:mb-10 xl:-mr-1">
              vivre
              這個品牌名稱源自法語,意為"生活"、"活著"。它象徵著我們對於高品質生活的熱愛與追求。vivre
              旨在成為一個分享美好生活體驗、發掘生活質感的平台。
            </p>
            <h3
              class="mb-4 text-h6 leading-5 font-bold tracking-wider text-neutral-600"
            >
              我們的品牌價值
            </h3>
            <ul class="flex flex-col gap-2 pl-2 text-fs-1 text-neutral-400">
              <li v-for="value in values" :key="value" class="flex">
                <span aria-hidden="true" class="w-4">·</span>{{ value }}
              </li>
            </ul>
          </div>
        </article>
        <article
          v-reveal
          class="flex flex-col-reverse gap-6 lg:flex-row lg:items-start"
        >
          <div class="flex-1 px-6 md:px-10">
            <h2
              class="mt-0.5 mb-4 text-h2-sm font-black text-neutral-600 md:mt-0 md:mb-[39px] md:text-h2"
            >
              風格特色
            </h2>
            <p class="mb-4 text-fs-1 text-neutral-400 md:mb-9">
              vivre<span class="max-md:hidden">{{ " " }}</span
              >所展現的風格特色,可以用知性、親和、用心、優雅與獨特這些詞語來概括。我們講求內容的原創性與探索精神,不跟風追隨潮流話題,而是真誠分享獨特的生活視角與體驗。無論是旅行、美食、居家、時尚等生活領域,我們都希望能夠呈現出與眾不同、縝密入微、內外兼具的見解,給讀者帶來嶄新的感受和啟迪。
            </p>
            <p class="text-fs-1 text-neutral-400">
              無論您是對美食、旅行、居家生活還是時尚風尚有獨到的見解和體會,只要切合vivre的價值理念與風格調性,我們都熱烈歡迎您加入這個平台,與我們一起分享和交流生活的點點滴滴。
            </p>
          </div>
          <AtomPicture
            name="about/about-2"
            alt="木桌上的沙拉與白酒"
            :desktop="[636, 390]"
            :mobile="[375, 200]"
            sizes="(min-width: 1024px) 636px, 100vw"
            class="h-[200px] w-full object-cover sm:h-[390px] lg:w-[49.075%] lg:rounded-lg"
          />
        </article>
      </div>
    </section>

    <!-- 大事記 -->
    <section class="bg-primary-200 px-3 py-10 md:pt-[81px] md:pb-20">
      <div
        class="mx-auto flex max-w-[1296px] flex-col gap-6 md:flex-row md:justify-between md:px-8 xl:pr-[33px]"
      >
        <h2
          class="text-center text-h2-sm font-black whitespace-nowrap text-neutral-500 md:text-h2"
        >
          大事記
        </h2>
        <ol class="flex max-w-[835px] flex-col gap-20 px-3 md:px-0">
          <li
            v-for="{ year, events } in timeline"
            :key="year"
            v-reveal
            class="flex flex-col items-start gap-[25px] md:gap-[22px] lg:flex-row lg:gap-[72px]"
          >
            <h3
              class="-mt-px bg-primary px-[11px] py-[11px] font-newsreader text-base leading-[22px] font-bold tracking-widest text-neutral-100 md:mt-0 md:py-3 md:text-2xl md:leading-[30px]"
            >
              {{ year }}
            </h3>
            <ul class="flex flex-col gap-6">
              <li
                v-for="{ month, text } in events"
                :key="month"
                class="flex gap-3 md:min-h-[29px] md:gap-4"
              >
                <h4
                  class="min-w-[38px] text-h6 leading-6 font-bold whitespace-nowrap text-neutral-400 md:w-12 md:min-w-0 md:shrink-0"
                >
                  <span class="font-newsreader md:text-h4">{{ month }}</span>月
                </h4>
                <p
                  class="-mr-1 border-l border-neutral-300 pl-3 text-fs-1 text-[#09090b] md:mr-0 md:pl-4"
                >
                  {{ text }}
                </p>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>

    <!-- 品牌願景 -->
    <section class="px-3 py-10 md:pt-[104px] md:pb-20">
      <div
        v-reveal
        class="mx-auto max-w-[856px] px-3 text-fs-1 text-neutral-400 md:px-10"
      >
        <h2
          class="mb-6 text-center text-h2-sm font-black text-neutral-500 md:mb-[37px] md:text-h2"
        >
          品牌願景
        </h2>
        <p class="mb-6 md:mb-9">
          我們的目標不僅是為讀者提供高水準的內容<span class="max-md:hidden"
            >，</span
          ><span class="md:hidden">,</span
          >更希望能真正啟發和影響讀者的生活方式與價值觀,引領走向更有意義、品質與質感的生活體驗。我們相信,生活的意義不僅僅在於外在物質條件的滿足,更多的是一種心靈層面的追求,一種對美好事物的不懈向往。因此,vivre
          的定位是成為啟迪現代人內在生活的引路人,給予靈感啟迪,引領讀者去體驗生活的真諦。
        </p>
        <p>
          我們衷心期盼<span class="max-md:hidden">，</span
          ><span class="md:hidden">,</span>vivre
          能為現代人的生活帶來無限靈感啟發,讓每個人的生活之路不僅優雅、從容,更有內在的意義與價值,豐富而燦爛。讓我們共同努力,將生活過得更有滋有味!期待您一同加入
          vivre<span class="max-md:hidden">，</span
          ><span class="md:hidden">,</span>攜手同行這段美妙的人生旅程。
        </p>
      </div>
    </section>
  </div>
</template>
