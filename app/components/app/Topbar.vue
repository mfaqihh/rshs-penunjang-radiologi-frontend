<script setup lang="ts">
defineProps<{ sidebarCollapsed: boolean }>();

const emit = defineEmits<{
  "open-nav": [];
  "toggle-sidebar": [];
}>();
</script>

<template>
  <header
    class="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-film-100 bg-white px-4 sm:px-8"
  >
    <Button
      class="lg:hidden"
      icon="pi pi-bars"
      severity="secondary"
      text
      aria-label="Buka menu"
      @click="emit('open-nav')"
    />

    <Button
      class="hidden lg:inline-flex"
      :icon="sidebarCollapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'"
      severity="secondary"
      text
      :aria-label="sidebarCollapsed ? 'Perbesar sidebar' : 'Perkecil sidebar'"
      :aria-pressed="sidebarCollapsed"
      :title="sidebarCollapsed ? 'Perbesar sidebar' : 'Perkecil sidebar'"
      @click="emit('toggle-sidebar')"
    />

    <AppUserMenu />
  </header>
</template>
