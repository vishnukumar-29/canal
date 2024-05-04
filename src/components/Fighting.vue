<template>
  <div class="bg-lightBlue">
    <div class="xl:max-w-[1344px] px-3 container mx-auto">
      <div class="flex items-center justify-between">
        <div class="w-1/2">
          <p
            class="font-bold text-[50px] text-lightBlack max-w-[600px] mb-[21px] leading-[120%]"
          >
            {{ fightingData.title }}
          </p>
          <p
            class="font-normal text-lg text-lightBlack leading-[140%] pb-[20px]"
          >
            {{ fightingData.description }}
          </p>
          <div
            class="bg-white border border-[#EEEEEE] py-[25px] px-[30px] mt-[30px] max-w-[600px]"
          ></div>
        </div>
        <img
          class="w-1/2"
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
