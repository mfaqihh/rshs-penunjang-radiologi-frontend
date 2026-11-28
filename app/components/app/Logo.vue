<script setup lang="ts">
defineProps<{
  inverted?: boolean;
  compact?: boolean;
  iconOnly?: boolean;
}>();
</script>

<template>
  <div
    class="flex items-center"
    :class="[
      iconOnly ? 'gap-0' : 'gap-3',
      inverted ? 'text-white' : 'text-film-800',
    ]"
    :role="iconOnly ? 'img' : undefined"
    :aria-label="iconOnly ? 'Penunjang Radiologi RSUP Dr. Hasan Sadikin Bandung' : undefined"
  >
    <svg
      class="size-9 shrink-0"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 11V6a2 2 0 0 1 2-2h5M21 4h5a2 2 0 0 1 2 2v5M28 21v5a2 2 0 0 1-2 2h-5M11 28H6a2 2 0 0 1-2-2v-5"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
    </svg>

    <div v-if="!iconOnly" class="leading-tight">
      <p :class="compact ? 'whitespace-nowrap text-base' : 'text-lg'" class="font-bold tracking-tight">
        Penunjang Radiologi
      </p>
      <p :class="[compact ? 'text-xs' : 'text-sm', inverted ? 'text-film-200' : 'text-ink-soft']">
        RSUP Dr. Hasan Sadikin Bandung
      </p>
    </div>
  </div>
</template>
