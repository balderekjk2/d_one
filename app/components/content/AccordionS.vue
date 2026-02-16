<script setup lang="ts">
interface Props {
  items: {
    label: string;
    content: string;
  }[];
}

defineProps<Props>();
</script>

<template>
  <UAccordion v-bind="$props" />
</template>
