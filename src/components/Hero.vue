<template>
  <section class="relative min-h-screen overflow-hidden z-[1]">
    <span class="absolute top-0 left-0 z-[-1] shadow-animation">
      <HeroLeftTopShadow />
    </span>
    <span class="absolute top-0 left-0 z-[-1] shadow-animation">
      <HeroMidShadow />
    </span>
    <NavBar />
    <div
      class="xl:max-w-[1344px] px-3 container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between min-h-[calc(100vh-116px)] pt-4 sm:pt-0"
    >
      <div class="lg:max-w-[700px] text-center lg:text-start">
        <h1
          class="text-lightBlack font-bold text-[32px] sm:text-4xl md:text-[40px] lg:text-[44px] xl:text-[64px] !leading-[120%]"
        >
          The Route to Upward Financial Mobility is Open
        </h1>
        <p
          class="text-greyscale font-bold mt-4 lg:mt-[30px] mb-4 lg:mb-8 xl:mb-[50px] text-base md:text-lg lg:text-xl xl:text-2xl leading-[141%]"
        >
          Turn fees of check cashing and remittances into increased saving and
          spending.
        </p>
        <p
          class="text-green font-bold text-base md:text-lg lg:text-xl xl:text-2xl leading-[141%] mb-4"
        >
          Join the Waitlist
        </p>
        <form
          class="flex justify-center lg:justify-start items-center gap-2 xs:gap-3 sm:gap-5"
          @submit.prevent
        >
          <div
            class="relative w-[65%] sm:w-full max-w-[300px] xl:max-w-[391px]"
          >
            <span
              class="absolute top-1/2 translate-y-[-50%] left-3 sm:left-5 hidden xs:block"
            >
              <Mail class="max-w-[20px] h-auto sm:max-w-none" />
            </span>
            <input
              class="py-3 sm:py-4 px-3 xs:ps-9 sm:ps-[54px] border border-[#E0E0E0] bg-[#EEEEEE] w-full placeholder:text-darkDray text-lightBlack text-sm sm:text-base md:text-lg font-normal focus:outline-none focus:border-lightBlack"
              type="email"
              name="email"
              placeholder="Enter Your Email Address"
              required
            />
          </div>
          <button
            class="bg-green font-normal text-sm sm:text-base md:text-lg text-white py-3 sm:py-4 px-4 sm:px-6 duration-300 hover:bg-white hover:text-green border border-transparent hover:border-green"
            type="submit"
          >
            Join Now
          </button>
        </form>
      </div>
      <div class="max-w-[350px] lg:max-w-[480px] xl:max-w-[546px]">
        <img
          class="w-full"
          src="/assets/images/hero/hero-img.webp"
          alt="hero-img"
        />
      </div>
    </div>
  </section>
</template>
<script setup>
import NavBar from "./NavBar.vue";
import HeroLeftTopShadow from "./icons/HeroLeftTopShadow.vue";
import HeroMidShadow from "./icons/HeroMidShadow.vue";
import Mail from "./icons/Mail.vue";
</script>
