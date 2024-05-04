<template>
  <div class="relative">
    <span
      class="absolute top-[35%] left-0 -translate-y-1/2 z-[-1] w-full max-w-[100px] sm:max-w-[200px] md:max-w-[300px] lg:max-w-[500px] left_yellow_shadow"
    >
      <PurpleShadowLeft />
    </span>
    <span
      class="absolute top-[80%] right-0 -translate-y-1/2 z-[-1] w-full max-w-[100px] sm:max-w-[200px] md:max-w-[300px] lg:max-w-[550px] left_yellow_shadow"
    >
      <YellowShadowRight />
    </span>
    <div class="xl:max-w-[1344px] px-3 container mx-auto">
      <div class="py-10 sm:py-14 md:py-24 lg:py-32 xl:py-[150px]">
        <h2
          class="font-bold text-2xl md:text-3xl lg:text-4xl xl:text-[50px] text-lightBlack text-center mb-5 sm:mb-7 md:mb-10 lg:mb-[50px]"
        >
          {{ tideMinutesData.title }}
        </h2>
        <div
          class="flex items-center justify-center gap-5 sm:gap-10 md:gap-14 lg:gap-20 xl:gap-24 2xl:gap-[106px] relative flex-col xs:flex-row"
        >
          <img
            class="w-full max-w-[80px] xs:max-w-[260px] sm:max-w-[400px] md:max-w-[540px] hidden xs:block lg:max-w-[700px] xl:max-w-[850px] 2xl:max-w-[1040px] absolute z-[-1] top-[38%] left-[48%] -translate-x-1/2"
            src="/assets/images/tideMinutes/arrow.webp"
            alt="logo"
          />
          <img
            class="w-full top-[6.7%] max-w-[235px] xs:max-w-[260px] sm:max-w-[400px] md:max-w-[540px] xs:hidden lg:max-w-[700px] xl:max-w-[850px] 2xl:max-w-[1040px] absolute z-[-1] left-[48%] -translate-x-1/2"
            src="/assets/images/tideMinutes/mobile-arrow.webp"
            alt="logo"
          />
          <img
            class="w-full max-w-[170px] xs:max-w-[100px] sm:max-w-[180px] md:max-w-[200px] lg:max-w-[250px] xl:max-w-[300px] 2xl:max-w-[388px]"
            src="/assets/images/tideMinutes/left-elements.webp"
            alt="logo"
          />

          <img
            class="w-full max-w-[160px] xs:max-w-[100px] sm:max-w-[180px] md:max-w-[200px] lg:max-w-[250px] xl:max-w-[300px] 2xl:max-w-[370px]"
            src="/assets/images/tideMinutes/tide-phone.webp"
            alt="logo"
          />
          <img
            class="w-full max-w-[170px] xs:max-w-[100px] sm:max-w-[180px] md:max-w-[200px] lg:max-w-[250px] xl:max-w-[300px] 2xl:max-w-[388px]"
            src="/assets/images/tideMinutes/right-elements.webp"
            alt="logo"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PurpleShadowLeft from "./common/icons/PurpleShadowLeft.vue";
import YellowShadowRight from "./common/icons/YellowShadowRight.vue";
const tideMinutesData = {
  title: "Turn The Tide In Minutes",
};
</script>
