<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

defineProps<{ to: RouteLocationRaw }>();
</script>

<template>
  <NuxtLink
    :to="to"
    class="block rounded-sm bg-primary-300 px-2 py-1 font-bold whitespace-nowrap text-primary transition duration-300 hover:bg-primary hover:text-white"
  >
    <slot />
  </NuxtLink>
</template>
