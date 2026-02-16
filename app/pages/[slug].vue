<script setup>
const slug = useRoute().params.slug;
const { data: page } = await useAsyncData(`pages-${slug}`, () => {
  return queryCollection("pages").path(`/${slug}`).first();
});
</script>

<template>
  <ContentRenderer :value="page" />
</template>
