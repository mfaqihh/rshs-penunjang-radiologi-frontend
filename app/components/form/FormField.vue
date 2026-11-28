<script setup lang="ts">
/**
 * Pembungkus label + pesan galat untuk satu kontrol form.
 * Netral terhadap library: kontrolnya (InputText, Password, Select, dll.) masuk lewat slot.
 *
 * Pasang `id` yang sama pada kontrol di dalam slot supaya label terhubung dengannya.
 * Pesan galat memakai id `${id}-error` untuk dirujuk lewat `aria-describedby`.
 */
defineProps<{
  id: string;
  label: string;
  error?: string;
  hint?: string;
}>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-sm font-medium text-ink">{{ label }}</label>
    <slot />
    <p v-if="hint && !error" :id="`${id}-hint`" class="text-sm text-ink-soft">
      {{ hint }}
    </p>
    <p
      v-if="error"
      :id="`${id}-error`"
      role="alert"
      class="text-sm text-red-700"
    >
      {{ error }}
    </p>
  </div>
</template>
