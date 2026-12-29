<script setup lang="ts">
import type { ImageName } from "~/utils/images";

type SharedName<T> = T extends `desktop/${infer Name}`
  ? `mobile/${Name}` extends ImageName
    ? Name
    : never
  : never;

/** 依 640px 切換 mobile 與 desktop 的同名圖片 */
const {
  name,
  desktop,
  eager = false,
  sizes,
} = defineProps<{
  name: SharedName<ImageName>;
  alt: string;
  desktop: [width: number, height: number];
  mobile: [width: number, height: number];
  eager?: boolean;
  /** 640px 以上時圖片的寬度，預設為設計稿的寬度 */
  sizes?: string;
}>();
defineOptions({ inheritAttrs: false });

const source = computed(() =>
  imageSource(`desktop/${name}`, sizes ?? `${desktop[0]}px`),
);
</script>

<template>
  <picture class="contents [&>source]:hidden">
    <source
      media="(max-width: 639px)"
      :srcset="imageSrcset(`mobile/${name}`)"
      sizes="100vw"
      :width="mobile[0]"
      :height="mobile[1]"
    />
    <img
      v-bind="{ ...source, ...$attrs }"
      :alt="alt"
      :width="desktop[0]"
      :height="desktop[1]"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </picture>
</template>
