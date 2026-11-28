<script setup lang="ts">
defineProps<{ collapsed?: boolean }>();
const { items } = useNavigation();
</script>

<template>
  <nav class="flex h-full flex-col bg-film-900" aria-label="Menu utama">
    <div
      class="flex items-center"
      :class="collapsed ? 'justify-center px-2 py-4' : 'p-4'"
    >
      <AppLogo inverted compact :icon-only="collapsed" />
    </div>

    <ul class="flex flex-col gap-1" :class="collapsed ? 'px-2' : 'px-3'">
      <li v-for="item in items" :key="item.to">
        <AppSidebarLink :item="item" :collapsed="collapsed" />
      </li>
    </ul>
  </nav>
</template>
