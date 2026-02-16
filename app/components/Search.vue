<script setup lang="ts">
const { data: navigation } = await useAsyncData("navigation", () =>
  queryCollectionNavigation("posts"),
);
const { data: files } = await useAsyncData("search", () =>
  queryCollectionSearchSections("posts"),
);
const filteredFiles = computed(
  () => files.value?.filter((file) => !file.id.includes("#")) || [],
);

const searchTerm = ref("");
</script>

<template>
  <ClientOnly>
    <UContentSearch
      v-model:search-term="searchTerm"
      :files="filteredFiles"
      :navigation="navigation"
      :fuse="{ resultLimit: 42 }"
    />
  </ClientOnly>
</template>
