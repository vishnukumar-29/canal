<template>
  <div class="bg-lightBlue py-10 sm:py-14 md:py-20 lg:py-32 xl:py-[164px]" id="mission">
    <div class="xl:max-w-[1344px] px-3 container mx-auto">
      <div
        class="flex items-center justify-between gap-5 sm:gap-10 flex-col-reverse lg:flex-row"
      >
        <div class="w-full max-w-[600px]">
          <p
            class="font-bold text-2xl md:text-3xl lg:text-4xl xl:text-[50px] text-lightBlack max-w-[600px] mb-3 sm:mb-[21px] !leading-[120%] text-center lg:text-start"
          >
            {{ fightingData.title }}
          </p>
          <p
            class="font-normal text-base sm:text-lg text-lightBlack leading-[140%] pb-3 sm:pb-[20px] text-center lg:text-start"
          >
            {{ fightingData.description }}
          </p>
          <div
            v-for="(data, index) in fightingData.cards"
            :key="index"
            class="bg-white border border-[#EEEEEE] py-3 xs:py-4 xl:py-[25px] px-3 xs:px-4 xl:px-[30px] mt-4 sm:mt-6 md:mt-[30px] flex items-center justify-between duration-300 hover:shadow-xl"
          >
            <div class="flex items-center gap-2 sm:gap-5">
              <div
                class="w-full max-w-[30px] sm:max-w-[40px] md:max-w-[50px] category_icon"
              >
                <component :is="data.icon" />
              </div>
              <p
                class="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-black"
              >
                {{ data.title }}
              </p>
            </div>
            <p
              class="text-darkPink text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-bold"
            >
              {{ data.progress }}
            </p>
          </div>
        </div>
        <img
          class="w-full max-w-[350px] lg:max-w-[450px] xl:max-w-[615px]"
          src="/assets/images/fighting/illustration.webp"
          alt="illustration"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import Cash from "./common/icons/Cash.vue";
import Dollar from "./common/icons/Dollar.vue";
import Card from "./common/icons/Card.vue";
const fightingData = {
  title: "Fighting the Current with your Finances?",
  description:
    "You could be paying separate fees for each financial product you use.",
  cards: [
    { title: "Check Cashing", progress: "4.5-9.9% Fee", icon: Cash },
    { title: "Remittance", progress: "4.-11.5% Fee", icon: Dollar },
    { title: "Prepaid Card Reload", progress: "4.-11.5% Fee", icon: Card },
  ],
};
</script>

<style>
.category_icon svg {
  width: 100%;
  height: 100%;
}
</style>
