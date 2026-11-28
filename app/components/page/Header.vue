<script setup lang="ts">
// Dipanggil sebagai <PageHeader>. Dipakai di setiap halaman dalam supaya judulnya seragam.
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <header class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-ink">{{ title }}</h1>
      <p v-if="description" class="mt-1 text-ink-soft">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="flex gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>
