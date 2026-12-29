<script setup lang="ts">
const showMobileNav = ref(false);
const route = useRoute();
const { account } = useDemoAccount();

const links = [
  { title: "所有文章", to: "/articles" },
  { title: "訂閱方案", to: "/plans" },
  { title: "關於我們", to: "/about" },
];
const isActive = (to: string) =>
  route.path === to || route.path.startsWith(`${to}/`);
const accountLink = computed(() =>
  account.value
    ? { to: "/member", text: "會員中心" }
    : { to: "/login", text: "登入 / 註冊" },
);
/** 內頁大圖直接接在導覽列下方，設計稿沒有分隔線 */
const hasBanner = computed(() => Boolean(route.meta.banner));
/** 文章內頁的手機版導覽列在設計稿是白底 */
const isArticle = computed(() => route.path.startsWith("/articles/"));
</script>

<template>
  <header
    class="sticky top-0 z-40 bg-primary-100/90 backdrop-blur-sm"
    :class="isArticle && 'max-lg:bg-white/90'"
  >
    <div
      class="mx-auto flex h-[60px] max-w-[1320px] items-center justify-between px-3 lg:h-[124px]"
    >
      <div class="flex items-center gap-9">
        <NuxtLink
          to="/"
          aria-label="Vivre 首頁"
          class="transition duration-300 hover:opacity-70"
        >
          <picture>
            <source
              media="(max-width: 1023px)"
              srcset="/images/logo-sm.webp"
              width="68"
              height="20"
            />
            <img src="/images/logo.webp" alt="" width="96" height="28" />
          </picture>
        </NuxtLink>
        <LayoutSearchForm id="header-search" class="hidden lg:block" />
      </div>
      <nav aria-label="主要導覽" class="hidden lg:block">
        <ul
          class="flex items-center gap-[18px] text-h6 font-bold text-neutral-500"
        >
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="group block px-5 py-2 transition duration-300 hover:text-accent-200"
              :class="isActive(link.to) && 'text-accent-200'"
              ><span class="link-underline">{{ link.title }}</span></NuxtLink
            >
          </li>
          <li>
            <AtomButton
              v-bind="accountLink"
              size="sm"
              class="h-[52px]! px-6! font-semibold!"
            />
          </li>
        </ul>
      </nav>
      <button
        type="button"
        class="-mr-1 block cursor-pointer px-3 pt-3.5 pb-2.5 lg:hidden"
        aria-label="開啟導覽選單"
        aria-controls="mobile-navigation"
        :aria-expanded="showMobileNav"
        @click="showMobileNav = true"
      >
        <img src="/icons/menu.webp" alt="" width="24" height="24" />
      </button>
    </div>
    <div
      v-if="!hasBanner"
      class="absolute inset-x-3 bottom-0 mx-auto hidden max-w-[1296px] border-b border-neutral-300 lg:block"
    />
  </header>

  <!-- 行動版 Modal 導覽選單 -->
  <LayoutMobileNav v-model:show="showMobileNav">
    <LayoutSearchForm id="menu-search" class="mb-6" />
    <ul class="mb-10 flex flex-col gap-6 text-h6 font-bold">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="block p-3 leading-5 transition duration-300 hover:text-accent-200"
          :class="isActive(link.to) && 'text-accent-200'"
          >{{ link.title }}</NuxtLink
        >
      </li>
    </ul>
    <AtomButton v-bind="accountLink" size="sm" />
  </LayoutMobileNav>
</template>
