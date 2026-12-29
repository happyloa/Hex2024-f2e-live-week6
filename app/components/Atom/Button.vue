<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";
import { NuxtLink } from "#components";

const {
  intent = "green",
  size = "responsive",
  type = "button",
  hasIcon = false,
  to,
  disabled = false,
} = defineProps<{
  intent?: "green" | "gray";
  /** responsive：手機為 sm，768px 起為 lg */
  size?: "lg" | "sm" | "responsive";
  text: string;
  hasIcon?: boolean;
  /** 有 to 時輸出連結，否則輸出 button */
  to?: RouteLocationRaw;
  type?: "button" | "submit";
  disabled?: boolean;
}>();

const sizes = {
  sm: "h-[46px] px-5 text-h6 font-bold",
  lg: "h-14 px-6 text-h5 font-black",
  // 手機版外觀高 44px，設計稿的版面佔 46px，差的 2px 留在下方
  responsive:
    "mb-0.5 h-11 px-5 text-h6 font-bold md:mb-0 md:h-14 md:px-6 md:text-h5 md:font-black",
};
const isLink = computed(() => Boolean(to) && !disabled);
</script>

<template>
  <component
    :is="isLink ? NuxtLink : 'button'"
    v-bind="isLink ? { to } : { type, disabled }"
    class="group flex cursor-pointer items-center justify-center gap-3 rounded-full whitespace-nowrap transition duration-300 active:scale-[0.98] disabled:cursor-not-allowed"
    :class="[
      sizes[size],
      intent === 'green'
        ? 'bg-accent-200 text-white hover:bg-accent-300 disabled:bg-neutral-200'
        : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200 hover:text-neutral-500 disabled:bg-neutral-100 disabled:text-neutral-300',
    ]"
  >
    <!-- 設計稿最後一個字後面沒有字距；桌面版文字低 1px -->
    <span
      class="-mr-[0.1em]"
      :class="size !== 'sm' && 'md:relative md:top-px'"
      >{{ text }}</span
    >
    <AtomArrow
      v-if="hasIcon"
      class="transition-transform duration-300 group-hover:translate-x-1"
      :class="
        size === 'responsive'
          ? 'size-5! md:size-6!'
          : size === 'sm' && 'size-5!'
      "
    />
  </component>
</template>
