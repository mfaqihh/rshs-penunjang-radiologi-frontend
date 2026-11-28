<script setup lang="ts">
// Kerangka halaman dalam: sidebar tetap di layar lebar, laci (drawer) di layar sempit.
const route = useRoute()
const mobileNavOpen = ref(false)
const sidebarCollapsed = ref(false)

// Tutup laci setelah berpindah halaman.
watch(
  () => route.path,
  () => {
    mobileNavOpen.value = false
  },
)
</script>

<template>
  <div
    class="min-h-dvh transition-[grid-template-columns] duration-200 ease-in-out motion-reduce:transition-none lg:grid"
    :class="sidebarCollapsed ? 'lg:grid-cols-[5rem_minmax(0,1fr)]' : 'lg:grid-cols-[16rem_minmax(0,1fr)]'"
  >
    <aside class="hidden lg:block">
      <div class="sticky top-0 h-dvh">
        <AppSidebar :collapsed="sidebarCollapsed" />
      </div>
    </aside>

    <Drawer
      v-model:visible="mobileNavOpen"
      class="w-64 border-0 bg-film-900 lg:hidden"
      aria-label="Menu utama"
      :pt="{ header: { class: 'hidden' }, content: { class: 'p-0' } }"
    >
      <AppSidebar />
    </Drawer>

    <div class="flex min-w-0 flex-col">
      <AppTopbar
        :sidebar-collapsed="sidebarCollapsed"
        @open-nav="mobileNavOpen = true"
        @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed"
      />
      <main class="flex-1 p-4 sm:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
