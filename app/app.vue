<template>
  <div
    class="flex min-h-dvh flex-col bg-primary-100 selection:bg-accent-200 selection:text-white"
  >
    <a
      href="#main"
      class="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-accent-200 px-5 py-2 font-bold text-white transition focus:translate-y-0"
      >跳至主要內容</a
    >
    <NuxtLoadingIndicator color="#569573" :height="2" />
    <NuxtRouteAnnouncer />
    <LayoutHeader />
    <main id="main" tabindex="-1" class="grow outline-hidden">
      <NuxtPage />
    </main>
    <LayoutFooter />
  </div>
</template>
