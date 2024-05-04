<template>
  <div class="relative">
    <span
      class="absolute top-40 lg:top-1/2 left-0 -translate-y-1/2 z-[-1] w-full max-w-[350px] left_yellow_shadow"
    >
      <YellowShadowLeft />
    </span>

    <div
      class="xl:max-w-[1344px] px-3 container mx-auto py-10 sm:py-14 md:py-24 lg:py-32 xl:py-[150px]"
    >
      <div
        class="flex items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-[75px] flex-col lg:flex-row"
      >
        <img
          class="w-full max-w-[350px] lg:max-w-[450px] xl:max-w-[600px]"
          src="/assets/images/swimming/illustration.webp"
          alt="illustration"
        />
        <div class="max-w-[562px] text-center lg:text-start">
          <h2
            class="font-bold text-2xl md:text-3xl lg:text-4xl xl:text-[50px] text-lightBlack !leading-[120%] md:pb-[14px]"
          >
            {{ fightingData.title }}
          </h2>
          <p
            class="font-normal text-base md:text-lg !leading-[140%] pt-3 sm:mt-4"
            v-for="(data, index) in fightingData.description"
            :key="index"
          >
            {{ data }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import YellowShadowLeft from "./common/icons/YellowShadowLeft.vue";
const fightingData = {
  title: "Swimming Upstream with your Finances?",
  description: [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem",
  ],
};
</script>

<style>
.left_yellow_shadow svg {
  width: 100%;
}
</style>
