<script setup>
import Search from "~/components/Search.vue";
import Footer from "~/components/Footer.vue";

const items = [
  { label: "home", to: "/" },
  { label: "annual convention", to: "/annual-convention" },
  { label: "register", to: "/register" },
  { label: "about us", to: "/about-us" },
];
</script>

<template>
  <div class="flex flex-col h-dvh">
    <UHeader class="darkly">
      <template #left>
        <UContentSearchButton :collapsed="false" />
        <Search />
      </template>

      <template #right>
        <UNavigationMenu :items="items" class="hidden lg:flex" />
      </template>

      <template #body>
        <div>
          <UNavigationMenu
            :items="items"
            orientation="vertical"
            class="lg:hidden -mx-2.5"
          />
        </div>
      </template>
    </UHeader>

    <UMain class="flex-1 min-h-none w-full">
      <div
        class="bg-[url(../nhea-banner.jpg)] bg-top grid place-items-center h-95 overflow-hidden w-full"
      />
      <div
        class="flex flex-col lg:flex-row gap-8 max-w-(--ui-container) mx-auto my-6 px-4 sm:px-6 lg:px-8"
      >
        <div class="flex-1">
          <slot />
        </div>
        <Announcements />
      </div>
    </UMain>
    <Footer />
  </div>
</template>
