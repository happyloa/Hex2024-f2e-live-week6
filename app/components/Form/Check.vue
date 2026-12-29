<script setup lang="ts">
const { type = "checkbox" } = defineProps<{
  id: string;
  label: string;
  type?: "checkbox" | "radio";
}>();
const model = defineModel<boolean>({ required: true });
</script>

<template>
  <label
    :for="id"
    class="flex w-fit cursor-pointer items-center text-fs-1 font-normal text-neutral-500"
  >
    <span class="grid place-items-center p-2">
      <input
        :id="id"
        v-model="model"
        :name="id"
        :type="type"
        :value="true"
        class="peer col-start-1 row-start-1 size-4 cursor-pointer appearance-none border border-neutral-300 bg-white transition duration-300 checked:border-accent-200 checked:bg-accent-200 hover:border-accent-200"
        :class="type === 'radio' ? 'rounded-full' : 'rounded-xs'"
      />
      <span
        v-if="type === 'radio'"
        class="pointer-events-none col-start-1 row-start-1 size-1.5 rounded-full bg-white"
      />
      <svg
        v-else
        aria-hidden="true"
        viewBox="0 0 24 24"
        class="pointer-events-none col-start-1 row-start-1 size-4 text-white opacity-0 peer-checked:opacity-100"
      >
        <path
          d="M16.455 7.455A1.125 1.125 0 0 1 18.06 9.03l-5.988 7.485a1.124 1.124 0 0 1-1.62.03l-3.967-3.969a1.125 1.125 0 1 1 1.59-1.59l3.14 3.14 5.21-6.638z"
          fill="currentColor"
        />
      </svg>
    </span>
    {{ label }}
  </label>
</template>
