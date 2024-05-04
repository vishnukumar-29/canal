<template>
  <div class="bg-lightBlack">
    <div class="xl:max-w-[1344px] px-3 container mx-auto">
      <div
        class="flex justify-between py-10 sm:py-14 md:py-20 md:pt-[104px] md:pb-[84px] flex-wrap"
      >
        <div
          class="w-full sm:w-1/2 lg:w-[22%] xl:w-1/4 text-center sm:text-start"
        >
          <a
            href="/"
            class="max-w-[129px] inline-block mb-5 sm:mb-10 lg:mb-[50px]"
          >
            <img
              class="w-full"
              src="/assets/common/white-logo.png"
              alt="logo"
            />
          </a>
          <p
            class="font-semibold text-white text-lg sm:text-[22px] leading-[172%] mb-5"
          >
            {{ footerData.followTitle }}
          </p>
          <div
            class="flex items-center text-red-50 gap-[13px] justify-center sm:justify-start"
          >
            <a
              class="size-[35px] sm:size-[44px] bg-green hover:bg-yellow rounded-full flex items-center justify-center duration-300 social_icons"
              v-for="(obj, index) in footerData.socialLinks"
              :key="index"
              :href="obj.url"
            >
              <component :is="obj.icon" />
            </a>
          </div>
        </div>
        <div class="w-full sm:w-1/2 lg:w-[35%] xl:w-1/3 mt-10 sm:mt-0">
          <div class="flex justify-between text-center sm:text-start">
            <div v-for="(group, index) in footerData.links" :key="index">
              <p
                class="font-bold text-lg sm:text-xl xl:text-2xl text-white lg:pb-3"
              >
                {{ group.title }}
              </p>
              <div class="flex flex-col">
                <a
                  class="inline-block text-white text-sm sm:text-base md:text-lg mt-3 sm:mt-[17px] hover:opacity-70 duration-300"
                  v-for="(link, linkIndex) in group.links"
                  :key="linkIndex"
                  :href="link.url"
                >
                  {{ link.title }}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="w-full lg:w-1/3 mt-10 lg:mt-0 text-center sm:text-start">
          <p class="font-bold text-white text-xl sm:text-2xl mb-[10px]">
            {{ footerData.form.title }}
          </p>
          <p class="font-normal text-white text-lg mb-5 sm:mb-8 lg:mb-9">
            {{ footerData.form.title }}
          </p>
          <form
            class="bg-white flex items-center p-[5px] max-w-[430px]"
            @submit.prevent
          >
            <input
              class="w-full px-3 xl:px-[31px] py-3 sm:py-[17px] bg-transparent text-lightBlack placeholder:text-lightDray focus:outline-none placeholder:font-semibold"
              type="email"
              required
              placeholder="Your Email"
            />
            <button
              class="bg-green px-5 sm:px-[30px] py-3 sm:py-4 xl:py-[18px] text-sm sm:text-lg text-white leading-[140%] border border-transparent hover:border-green duration-300 hover:bg-transparent hover:text-green"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
    <div class="border-t border-white w-full py-5">
      <p
        class="text-white text-center text-base sm:text-lg font-normal leading-[140%]"
      >
        Copyright {{currentYear}}  {{ footerData.copyRight }}
      </p>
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
  links: [
    {
      title: "Links",
      links: [
        { title: "Home", url: "/" },
        { title: "About us", url: "/" },
        { title: "Bookings", url: "/" },
        { title: "Blog", url: "/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { title: "Terms of use", url: "/" },
        { title: "Privacy policy", url: "/" },
        { title: "Cookie policy", url: "/" },
      ],
    },
    {
      title: "Product",
      links: [
        { title: "Take tour", url: "/" },
        { title: "Live chat", url: "/" },
        { title: "Reveiws", url: "/" },
      ],
    },
  ],
  form: {
    title: "Subscribe to Our Newsletter",
    subTitle: "Stay up to date",
  },
  copyRight: " uifry.com all rights reserved",
};
const currentYear = new Date().getFullYear();
</script>

<style></style>
