<script setup lang="ts">
interface Props {
  spacing?: number;
  primary?: boolean;
  unbold?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  spacing: 0,
  primary: false,
  unbold: false,
});

const mapper = {
  0: "*:my-0",
  1: "*:my-1",
  2: "*:my-2",
  3: "*:my-3",
  4: "*:my-4",
  5: "*:my-5",
  6: "*:my-6",
  7: "*:my-7",
} as const;

const margin = computed(() => mapper[props.spacing]);
const primary = props.primary ? "*:text-primary!" : undefined;
const unbold = props.unbold ? "*:font-normal!" : undefined;
</script>

<template>
  <div :class="['flex flex-col', margin, primary, unbold]" v-bind="$attrs">
    <slot />
  </div>
</template>
