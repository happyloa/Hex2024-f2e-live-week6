<script setup lang="ts">
defineProps<{ label: string }>();
defineEmits<{ prev: []; next: [] }>();

const buttonClass =
  "flex h-8 w-14 cursor-pointer items-center justify-center rounded-full border border-neutral-400 transition duration-300 hover:bg-neutral-400 hover:text-primary-200 active:scale-95";
</script>

<template>
  <div class="flex items-center gap-5 text-neutral-400">
    <button
      type="button"
      :class="buttonClass"
      :aria-label="`上一則${label}`"
      @click="$emit('prev')"
    >
      <AtomArrow direction="left" />
    </button>
    <span aria-hidden="true" class="w-20 border-t border-neutral-400" />
    <button
      type="button"
      :class="buttonClass"
      :aria-label="`下一則${label}`"
      @click="$emit('next')"
    >
      <AtomArrow />
    </button>
  </div>
</template>
