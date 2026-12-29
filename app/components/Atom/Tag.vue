<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

defineProps<{ to: RouteLocationRaw }>();
</script>

<template>
  <NuxtLink
    :to="to"
    class="block rounded-sm bg-primary-300 py-1 pr-[calc(0.5rem-0.1em)] pl-2 font-bold whitespace-nowrap text-primary transition duration-300 hover:bg-primary hover:text-white"
  >
    <slot />
  </NuxtLink>
</template>
