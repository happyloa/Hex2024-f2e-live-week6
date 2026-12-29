<script setup lang="ts">
import { articlePath, DESIGNED_ARTICLE } from "~/data/articles";
import { formatPrice, resolveOrder } from "~/data/plans";

usePageSeo("付款成功");

const { subscribe } = useDemoSubscription();
onMounted(subscribe);

const query = useHydratedQuery();
const order = computed(() =>
  resolveOrder(query.value.plan, query.value.billing),
);
</script>

<template>
  <section
    class="mx-auto max-w-[660px] px-3 pt-[60px] pb-[58px] md:pt-[100px] md:pb-[98px]"
  >
    <h1
      class="mb-6 flex items-center justify-center gap-3 text-h1-sm font-black text-accent-200 md:mb-10 md:gap-5 md:pl-[7px] md:text-h1"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        fill="currentColor"
        class="size-6 md:size-12"
      >
        <path
          class="check-pop"
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M46.062 7.938a1.5 1.5 0 0 1 0 2.124l-21 21a1.5 1.5 0 0 1-2.124 0l-9-9a1.502 1.502 0 0 1 2.124-2.124L24 27.878l19.938-19.94a1.5 1.5 0 0 1 2.124 0"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M24 7.5A16.5 16.5 0 1 0 40.5 24a1.5 1.5 0 0 1 3 0 19.5 19.5 0 1 1-9.75-16.89 1.5 1.5 0 1 1-1.5 2.595A16.4 16.4 0 0 0 24 7.5"
        />
      </svg>
      付款成功
    </h1>
    <div
      class="rounded-xl border border-primary-300 bg-white p-[23px] text-[#09090b] md:p-[39px]"
    >
      <h2 class="mb-6 text-h5 font-black md:text-h4">訂購資訊</h2>
      <div class="mb-6 border-y border-neutral-200 pt-6 pb-[22px] md:mb-10">
        <div class="mb-2 flex items-center justify-between gap-3 md:mb-3">
          <h3 class="text-h6 leading-5 font-bold md:text-h5 md:font-black">
            {{ order.plan.name }}方案
          </h3>
          <span
            class="relative -top-0.5 -mr-[0.1em] font-newsreader text-base leading-5 font-bold tracking-widest md:top-px md:-mr-[0.07em] md:font-humanist md:text-[1.375rem] md:leading-6 md:tracking-[0.07em]"
            >{{ formatPrice(order.total) }}</span
          >
        </div>
        <p class="mb-6 text-h6 leading-5 font-bold text-neutral-300 md:mb-10">
          {{ order.billingLabel }}
        </p>
        <dl
          class="flex flex-col gap-4 leading-5 font-bold text-neutral-400 *:flex *:justify-between"
        >
          <div>
            <dt class="text-h6 leading-5 text-neutral-300">開始日</dt>
            <dd
              class="relative -top-0.5 -mr-[0.1em] font-newsreader tracking-widest"
            >
              {{ order.startDate }}
            </dd>
          </div>
          <div>
            <dt class="text-h6 leading-5 text-neutral-300">終止日</dt>
            <dd
              class="relative -top-0.5 -mr-[0.1em] font-newsreader tracking-widest"
            >
              {{ order.endDate }}
            </dd>
          </div>
        </dl>
      </div>
      <AtomButton
        text="瀏覽文章"
        has-icon
        :to="articlePath(DESIGNED_ARTICLE)"
        class="md:h-[58px]"
      />
    </div>
  </section>
</template>
