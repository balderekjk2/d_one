<script setup>
const slug = useRoute().params.slug;
const { data: post } = await useAsyncData(`posts-${slug}`, () => {
  return queryCollection("posts").path(`/posts/${slug}`).first();
});
</script>

<template>
  <ContentRenderer :value="post" />
</template>
