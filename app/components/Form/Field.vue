<script setup lang="ts">
const { type = "text" } = defineProps<{
  id: string;
  label: string;
  type?: "text" | "email" | "password" | "textarea";
  placeholder?: string;
  autocomplete?: string;
  inputmode?: "text" | "numeric" | "email";
  maxlength?: number;
  error?: string;
}>();
const model = defineModel<string>({ required: true });
const fieldClass =
  "w-full rounded-lg bg-neutral-100 px-4 py-3 text-fs-1 font-normal text-neutral-500 outline-1 -outline-offset-1 outline-transparent transition duration-300 placeholder:text-neutral-300 hover:bg-neutral-200/60 focus:bg-white focus:outline-accent-200 aria-invalid:outline-special-danger";
</script>

<template>
  <div>
    <label
      :for="id"
      class="mb-2 block text-h6 leading-5 font-bold transition duration-300 md:mb-3"
      :class="error && 'text-special-danger'"
      >{{ label }}</label
    >
    <textarea
      v-if="type === 'textarea'"
      :id="id"
      v-model="model"
      :name="id"
      rows="6"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
      :class="fieldClass"
      class="block resize-y"
    />
    <input
      v-else
      :id="id"
      v-model="model"
      :name="id"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :maxlength="maxlength"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${id}-error` : undefined"
      :class="fieldClass"
      class="block"
    />
    <p
      v-if="error"
      :id="`${id}-error`"
      class="mt-2 text-sm tracking-wider text-special-danger"
    >
      {{ error }}
    </p>
  </div>
</template>
