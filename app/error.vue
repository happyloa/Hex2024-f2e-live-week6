<script setup lang="ts">
import type { NuxtError } from "#app";

const { error } = defineProps<{ error: NuxtError }>();
const isNotFound = computed(() => error.statusCode === 404);
usePageSeo(() => (isNotFound.value ? "找不到頁面" : "發生錯誤"));

const leave = (redirect: string) => clearError({ redirect });
</script>

<template>
  <div
    class="flex min-h-dvh flex-col bg-primary-100 selection:bg-accent-200 selection:text-white"
  >
    <LayoutHeader />
    <main
      class="flex grow flex-col items-center justify-center px-3 py-[60px] text-center md:py-[100px]"
    >
      <p
        class="mb-4 font-newsreader text-[4rem] leading-none font-bold tracking-widest text-primary md:text-[6rem]"
      >
        {{ error.statusCode }}
      </p>
      <h1
        class="mb-4 text-h1-sm font-black text-neutral-500 md:mb-6 md:text-h1"
      >
        {{ isNotFound ? "找不到這個頁面" : "頁面暫時無法顯示" }}
      </h1>
      <p class="mb-10 text-fs-1 text-neutral-400">
        {{
          isNotFound
            ? "網址可能打錯了，或文章已經下架。"
            : "請稍後再試一次，或先回到首頁。"
        }}
      </p>
      <div class="flex flex-wrap justify-center gap-4">
        <AtomButton text="回到首頁" has-icon @click="leave('/')" />
        <AtomButton intent="gray" text="所有文章" @click="leave('/articles')" />
      </div>
    </main>
    <LayoutFooter />
  </div>
</template>
