<script setup lang="ts">
export interface Crumb {
  title: string;
  to?: string;
}

/** 首頁固定為第一層，最後一項是目前頁面 */
const { items } = defineProps<{ items: Crumb[] }>();
const crumbs = computed<Crumb[]>(() => [{ title: "首頁", to: "/" }, ...items]);
</script>

<template>
  <nav
    aria-label="麵包屑"
    class="text-sm font-medium tracking-wider md:relative md:top-px md:pt-3 md:text-fs-1 md:font-medium"
  >
    <ol
      class="flex flex-wrap gap-x-[5.5px] leading-6 text-neutral-400 md:gap-x-[5px]"
    >
      <li
        v-for="(crumb, i) in crumbs"
        :key="crumb.title"
        class="flex gap-x-[5.5px] md:gap-x-[5px]"
      >
        <span
          v-if="i === crumbs.length - 1"
          aria-current="page"
          class="text-accent-200"
          >{{ crumb.title }}</span
        >
        <template v-else>
          <NuxtLink
            :to="crumb.to"
            class="transition duration-300 hover:text-accent-200"
            >{{ crumb.title }}</NuxtLink
          >
          <span aria-hidden="true">/</span>
        </template>
      </li>
    </ol>
  </nav>
</template>
