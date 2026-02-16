<script setup lang="ts">
const { data: announcements } = await useAsyncData("announcements", () =>
  queryCollection("announcements").all(),
);
</script>

<template>
  <div>
    <div v-for="ann in announcements" :key="ann.id">
      <UCard class="min-w-80" variant="outline">
        <ContentRenderer :value="ann" />
      </UCard>
    </div>
  </div>
</template>
