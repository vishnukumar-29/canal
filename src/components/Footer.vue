<template>
  <div class="bg-lightBlack">
    <div class="xl:max-w-[1344px] px-3 container mx-auto">
      <div class="flex justify-between pt-[104px]">
        <div class="w-1/4">
          <a href="/" class="max-w-[129px] inline-block mb-[50px]">
            <img
              class="w-full"
              src="/assets/common/white-logo.png"
              alt="logo"
            />
          </a>
          <p class="font-semibold text-white text-[22px] leading-[172%] mb-5">
            {{ footerData.followTitle }}
          </p>
          <div class="flex items-center text-red-50 gap-[13px]">
            <a
              class="size-[44px] bg-green hover:bg-yellow rounded-full flex items-center justify-center duration-300"
              v-for="(obj, index) in footerData.socialLinks"
              :key="index"
              :href="obj.url"
            >
              <component :is="obj.icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import Facebook from "./common/icons/Facebook.vue";
import Twitter from "./common/icons/Twitter.vue";
import Instagram from "./common/icons/Instagram.vue";
import LinkedIn from "./common/icons/LinkedIn.vue";
const footerData = {
  followTitle: "Follow Us",
  socialLinks: [
    { url: "https://www.facebook.com/", icon: Facebook },
    { url: "https://twitter.com/", icon: Twitter },
    { url: "https://www.instagram.com/", icon: Instagram },
    { url: "https://www.instagram.com/", icon: LinkedIn },
  ],
};
</script>
