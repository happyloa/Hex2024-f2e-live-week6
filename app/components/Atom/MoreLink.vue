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
    class="group flex items-center gap-3 font-newsreader font-bold tracking-[0.075em] text-accent-200 transition duration-300 hover:text-accent-300"
  >
    <span class="link-underline">{{ text }}</span>
    <AtomArrow
      v-if="hasIcon"
      class="transition-transform duration-300 group-hover:translate-x-1"
    />
  </NuxtLink>
</template>
