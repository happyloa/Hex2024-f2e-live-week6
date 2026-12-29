<script setup lang="ts">
import { topicPath, topics } from "~/data/articles";
</script>

<template>
  <section class="px-3 pt-[49px] pb-12 md:py-20">
    <div class="mx-auto max-w-[1296px]">
      <h2 class="mb-6 text-h2-sm font-black text-neutral-500 md:text-h2">
        熱門主題
      </h2>
      <ul class="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <li
          v-for="(topic, i) in topics"
          :key="topic.name"
          v-reveal="(i % 4) * 80"
        >
          <NuxtLink
            :to="topicPath(topic.name)"
            class="group relative isolate grid h-[84px] place-items-center overflow-hidden rounded-tl-[20px] rounded-br-[20px] text-h6 font-bold text-white sm:h-[200px] sm:text-h5 sm:font-black"
          >
            <AtomPicture
              :name="`home/${topic.image}`"
              alt=""
              :desktop="[306, 200]"
              :mobile="[351, 84]"
              sizes="(min-width: 1024px) 306px, 50vw"
              class="absolute inset-0 -z-10 size-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span
              class="absolute inset-0 -z-10 bg-neutral-600/40 opacity-0 transition duration-500 group-hover:opacity-100"
            />
            <h3>{{ topic.name }}</h3>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
