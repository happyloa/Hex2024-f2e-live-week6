<script setup lang="ts">
import { billingOptions, plans, type Billing } from "~/data/plans";

usePageSeo("訂閱方案");
const billing = ref<Billing>("yearly");
</script>

<template>
  <section class="px-3 pt-[30px] pb-[58px] md:py-[100px]">
    <div class="mx-auto max-w-[1296px]">
      <AtomBreadcrumb
        :items="[{ title: '訂閱方案' }]"
        class="mb-[23px] md:mb-8"
      />
      <h1
        class="mb-10 text-h1-sm font-black text-neutral-500 md:mb-[60px] md:text-h1"
      >
        訂閱方案
      </h1>
      <div
        role="group"
        aria-label="繳費方式"
        class="mx-auto mb-6 flex max-w-[416px] text-h6 font-bold md:mb-10 md:gap-6"
      >
        <button
          v-for="option in billingOptions"
          :key="option.id"
          type="button"
          :aria-pressed="billing === option.id"
          class="h-[46px] flex-1 cursor-pointer pl-[0.1em] transition duration-300 md:h-11 md:pt-1"
          :class="
            billing === option.id
              ? 'bg-accent-200 text-white'
              : 'text-neutral-400 hover:text-accent-200'
          "
          @click="billing = option.id"
        >
          {{ option.label }}
        </button>
      </div>
      <ul class="grid gap-6 lg:grid-cols-3">
        <li v-for="plan in plans" :key="plan.id">
          <PlanCard :plan="plan" :billing="billing" />
        </li>
      </ul>
    </div>
  </section>
</template>
