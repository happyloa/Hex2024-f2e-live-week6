<script setup lang="ts">
usePageSeo("首頁");
</script>

<template>
  <div>
    <HomeHero />
    <HomeTopics />
    <HomeFeatured
      class="defer-render [--defer-height:557px] xl:[--defer-height:449px]"
    />
    <HomePromo />
    <HomeTrending
      class="defer-render [--defer-height:498px] xl:[--defer-height:714px]"
    />
    <HomeTaste
      class="defer-render [--defer-height:1455px] md:[--defer-height:631px] xl:[--defer-height:607px]"
    />
    <HomeProposals
      class="defer-render [--defer-height:471px] xl:[--defer-height:592px]"
    />
    <HomeContactCta
      class="defer-render [--defer-height:148px] xl:[--defer-height:101px]"
    />
  </div>
</template>
