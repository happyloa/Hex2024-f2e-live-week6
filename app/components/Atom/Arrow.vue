<script setup lang="ts">
const { direction = "right" } = defineProps<{ direction?: "left" | "right" }>();
</script>

<template>
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    class="size-6 shrink-0"
    :class="direction === 'left' && 'rotate-180'"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M1.5 12a.75.75 0 0 1 .75-.75h17.69l-4.721-4.719a.751.751 0 0 1 1.062-1.062l6 6a.75.75 0 0 1 0 1.062l-6 6a.751.751 0 1 1-1.062-1.062l4.72-4.719H2.25A.75.75 0 0 1 1.5 12"
      fill="currentColor"
    />
  </svg>
</template>
