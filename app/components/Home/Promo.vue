<script setup lang="ts">
import { promoFeatures } from "~/data/home";
</script>

<template>
  <section
    class="relative overflow-hidden bg-primary-200 px-3 pt-[49px] pb-[46px] md:py-20"
  >
    <div v-reveal class="relative z-10 mx-auto flex flex-col items-center">
      <p
        class="mb-3 text-h6 font-bold text-accent-200 md:mb-5 md:text-h4 md:font-black md:text-primary"
      >
        \ 母親節強檔活動 /
      </p>
      <h2
        class="mb-6 text-center text-h2-sm font-black text-neutral-500 md:mb-5 md:text-h2"
      >
        家庭訂閱方案限時 7 折
      </h2>
      <ul class="mb-6 flex flex-col gap-4 text-fs-1 text-neutral-400 md:mb-10">
        <li
          v-for="feature in promoFeatures"
          :key="feature"
          class="flex items-center gap-3"
        >
          <img src="/icons/check.svg" alt="" width="24" height="24" />
          {{ feature }}
        </li>
      </ul>
      <AtomButton text="我想了解" to="/plans" />
    </div>
    <img
      src="/images/promo-1.svg"
      alt=""
      class="float-soft absolute -bottom-2 left-[calc(50%-636px)] hidden xl:block"
      loading="lazy"
      width="217"
      height="81"
      decoding="async"
    />
    <img
      src="/images/promo-2.svg"
      alt=""
      class="float-soft absolute -right-12 -bottom-2 w-40 [--float-delay:-2s] lg:right-12 lg:w-[300px] xl:right-[calc(50%-680px)]"
      loading="lazy"
      width="300"
      height="196"
      decoding="async"
    />
  </section>
</template>
