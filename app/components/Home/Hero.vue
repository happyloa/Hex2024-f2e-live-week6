<template>
  <section class="lg:px-3 lg:py-20">
    <div
      class="relative isolate mx-auto flex h-[551px] max-w-[1296px] flex-col items-center justify-end overflow-hidden px-3 pb-[46px] text-center text-white sm:h-[621px] sm:items-start sm:justify-center sm:px-[60px] sm:py-0 sm:text-left"
    >
      <AtomPicture
        name="home/banner"
        alt=""
        :desktop="[1296, 621]"
        :mobile="[375, 551]"
        eager
        class="hero-image absolute inset-0 -z-10 size-full object-cover"
      />
      <p
        class="hero-text mb-2 text-h6 font-bold md:mb-3 md:text-h5 md:font-black"
      >
        獻給新世代的生活風格誌
      </p>
      <h1
        class="hero-text mb-5 text-h1-sm font-black whitespace-nowrap [--hero-delay:120ms] md:mb-6 md:text-h1"
      >
        一起探索生活的無限可能
      </h1>
      <AtomButton
        text="馬上訂閱"
        to="/plans"
        has-icon
        class="hero-text [--hero-delay:240ms]"
      />
    </div>
  </section>
</template>
