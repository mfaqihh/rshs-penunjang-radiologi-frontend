<script setup lang="ts">
const MIN_GRAY = 48
const GRAY_RANGE = 180
const MIN_HEIGHT_PERCENT = 24
const HEIGHT_RANGE_PERCENT = 76

const props = withDefaults(
  defineProps<{
    steps?: number
    markerStep?: number
  }>(),
  { steps: 11, markerStep: 7 },
)

const bars = computed(() =>
  Array.from({ length: props.steps }, (_, index) => {
    const progress = index / (props.steps - 1)
    const gray = Math.round(MIN_GRAY + progress * GRAY_RANGE)
    return {
      index,
      color: `rgb(${gray} ${gray} ${gray})`,
      height: `${Math.round(MIN_HEIGHT_PERCENT + progress * HEIGHT_RANGE_PERCENT)}%`,
    }
  }),
)
</script>

<template>
  <div class="flex h-full items-end gap-px" aria-hidden="true">
    <div
      v-for="bar in bars"
      :key="bar.index"
      class="step relative flex-1"
      :style="{ height: bar.height, backgroundColor: bar.color, '--i': bar.index }"
    >
      <span
        v-if="bar.index === markerStep"
        class="absolute -top-3 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-safelight"
      />
    </div>
  </div>
</template>

<style scoped>
.step {
  transform-origin: bottom;
  animation: step-rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: calc(var(--i) * 70ms + 150ms);
}

@keyframes step-rise {
  from {
    transform: scaleY(0);
    opacity: 0;
  }
  to {
    transform: scaleY(1);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .step {
    animation: none;
  }
}
</style>
