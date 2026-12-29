<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

/** 「Read More／View More」文字連結；label 補足給螢幕閱讀器的說明 */
const { text = "View More", hasIcon = false } = defineProps<{
  to: RouteLocationRaw;
  label: string;
  text?: string;
  hasIcon?: boolean;
}>();
</script>

<template>
  <NuxtLink
    :to="to"
    :aria-label="`${text}：${label}`"
    class="group flex items-center gap-3 font-newsreader font-semibold tracking-[0.09em] text-accent-200 transition duration-300 hover:text-accent-300"
    :class="hasIcon && 'max-md:font-bold max-md:tracking-[0.075em]'"
  >
    <span class="link-underline">{{ text }}</span>
    <AtomArrow
      v-if="hasIcon"
      class="transition-transform duration-300 group-hover:translate-x-1"
    />
  </NuxtLink>
</template>
