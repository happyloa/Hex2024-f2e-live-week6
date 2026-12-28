<script setup lang="ts">
/** 依 640px 切換 /images/mobile 與 /images/desktop 的同名圖片 */
const { eager = false } = defineProps<{
  name: string;
  alt: string;
  desktop: [width: number, height: number];
  mobile: [width: number, height: number];
  eager?: boolean;
}>();
defineOptions({ inheritAttrs: false });
</script>

<template>
  <picture class="contents [&>source]:hidden">
    <source
      media="(max-width: 639px)"
      :srcset="`/images/mobile/${name}.webp`"
      :width="mobile[0]"
      :height="mobile[1]"
    />
    <img
      :src="`/images/desktop/${name}.webp`"
      :alt="alt"
      :width="desktop[0]"
      :height="desktop[1]"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      v-bind="$attrs"
    />
  </picture>
</template>
