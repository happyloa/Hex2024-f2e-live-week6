<script setup lang="ts">
import { articles } from "~/data/articles";

usePageSeo("會員中心");

const { account, logout } = useDemoAccount();
const { isSubscribed, unsubscribe } = useDemoSubscription();
const memberArticles = articles.filter((item) => item.membersOnly);

function leave() {
  logout();
  return navigateTo("/");
}
</script>

<template>
  <section class="px-3 pt-[30px] pb-[60px] md:py-[100px]">
    <div class="mx-auto max-w-[1296px]">
      <AtomBreadcrumb
        :items="[{ title: '會員中心' }]"
        class="mb-[23px] md:mb-8"
      />
      <h1
        class="mb-10 text-h1-sm font-black text-neutral-500 md:mb-[60px] md:text-h1"
      >
        會員中心
      </h1>

      <div
        v-if="!account"
        class="flex flex-col items-center rounded-xl border border-primary-300 bg-white p-6 text-center md:p-10"
      >
        <h2 class="mb-4 text-h4 font-black text-neutral-500">你還沒有登入</h2>
        <p class="mb-10 text-fs-1 text-neutral-400">
          登入後可以查看訂閱狀態與會員專屬文章。
        </p>
        <AtomButton text="前往登入" to="/login" has-icon />
      </div>

      <template v-else>
        <div class="mb-12 grid gap-6 md:mb-20 lg:grid-cols-2">
          <div
            class="flex flex-col items-start rounded-xl border border-primary-300 bg-white p-6 md:p-10"
          >
            <h2 class="mb-6 text-h4 font-black text-accent-200">帳號</h2>
            <p class="mb-2 text-h6 font-bold text-neutral-300">會員帳號</p>
            <p class="mb-10 text-h5 font-black break-all text-neutral-500">
              {{ account }}
            </p>
            <AtomButton
              intent="gray"
              size="sm"
              text="登出"
              class="mt-auto"
              @click="leave"
            />
          </div>
          <div
            class="flex flex-col items-start rounded-xl border bg-white p-6 md:p-10"
            :class="isSubscribed ? 'border-accent-200' : 'border-primary-300'"
          >
            <h2 class="mb-6 text-h4 font-black text-accent-200">訂閱</h2>
            <p class="mb-2 text-h6 font-bold text-neutral-300">目前狀態</p>
            <p class="mb-10 text-h5 font-black text-neutral-500">
              {{ isSubscribed ? "訂閱中" : "尚未訂閱" }}
            </p>
            <AtomButton
              v-if="isSubscribed"
              intent="gray"
              size="sm"
              text="取消訂閱"
              class="mt-auto"
              @click="unsubscribe"
            />
            <AtomButton
              v-else
              size="sm"
              text="看訂閱方案"
              to="/plans"
              has-icon
              class="mt-auto"
            />
          </div>
        </div>
        <h2
          class="mb-6 text-h2-sm font-black text-neutral-500 md:mb-10 md:text-h2"
        >
          會員專屬文章
        </h2>
        <ul
          class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
        >
          <li v-for="article in memberArticles" :key="article.slug">
            <ArticleCard :article="article" />
          </li>
        </ul>
      </template>
    </div>
  </section>
</template>
