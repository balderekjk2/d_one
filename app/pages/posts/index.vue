<script setup lang="ts">
import { h1 } from "#build/ui/prose";

const { data: posts } = await useAsyncData("posts", () => {
  return queryCollection("posts").all();
});
</script>

<template>
  <UPage>
    <ProseH1 class="text-primary font-normal">Posts</ProseH1>
    <UPageBody>
      <UContainer>
        <UBlogPosts>
          <UBlogPost
            v-for="(post, index) in posts"
            :key="index"
            v-bind="post"
            :to="post.path"
          />
        </UBlogPosts>
      </UContainer>
    </UPageBody>
  </UPage>
</template>
