<script setup lang="ts">
import { formatPrice, type Billing, type Plan } from "~/data/plans";

defineProps<{ plan: Plan; billing: Billing }>();
</script>

<template>
  <article
    class="flex h-full flex-col rounded-xl bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_0_#6E6B6726] md:p-10"
    :class="
      plan.highlighted
        ? 'text-neutral-500 outline-2 -outline-offset-2 outline-accent-200'
        : 'text-neutral-400 outline-1 -outline-offset-1 outline-primary-300 max-md:text-[#52525b]'
    "
  >
    <header class="mb-9 md:mb-0 md:h-[187px]">
      <h2
        class="mb-4 pl-[0.1em] text-h6 font-bold md:text-h5 md:font-black"
        :class="plan.highlighted && 'text-primary'"
      >
        {{ plan.name }}
      </h2>
      <p
        class="font-newsreader text-[2rem] leading-[38px] font-bold tracking-widest md:relative md:top-px md:pl-1.5 md:text-[2.5rem] md:leading-[48px]"
        :class="plan.highlighted && 'text-accent-200'"
      >
        {{ formatPrice(plan.price[billing]) }}
        <span
          class="ml-1 font-serif text-h5 font-black md:ml-0 md:text-h4"
          :class="
            plan.highlighted ? 'text-neutral-300' : 'max-md:text-[#a1a1aa]'
          "
          >/ 月</span
        >
      </p>
      <p
        v-if="plan.originalPrice"
        class="mt-4 font-newsreader text-xl leading-6 font-bold tracking-[0.075em] text-neutral-300 md:text-[1.375rem] md:leading-6"
      >
        <span class="sr-only">原價</span>
        <s class="decoration-1">{{
          formatPrice(plan.originalPrice[billing])
        }}</s>
      </p>
    </header>
    <ul
      class="mb-[60px] flex flex-col gap-7 text-left text-h6 font-bold md:relative md:top-px md:gap-6 md:text-h5"
    >
      <li
        v-for="(feature, i) in [
          ...plan.features,
          ...(plan.mobileFeatures ?? []),
        ]"
        :key="feature"
        class="flex items-center gap-2 leading-5 md:leading-6"
        :class="i >= plan.features.length && 'md:hidden'"
      >
        <img
          :src="`/icons/check-square-filled${plan.highlighted ? '-darker' : ''}.svg`"
          alt=""
          width="24"
          height="24"
          class="size-5 md:size-6"
        />{{ feature }}
      </li>
    </ul>
    <AtomButton
      :intent="plan.highlighted ? 'green' : 'gray'"
      text="我要訂閱"
      :to="{ path: '/plans/payment', query: { plan: plan.id, billing } }"
      has-icon
      class="mt-auto md:h-[58px]"
    />
  </article>
</template>
