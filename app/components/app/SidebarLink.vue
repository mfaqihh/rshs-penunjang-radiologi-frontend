<script setup lang="ts">
import type { NavItem } from "~/types/navigation";

defineProps<{ item: NavItem; collapsed?: boolean }>();
</script>

<template>
  <!-- Menu yang halamannya belum ada: tampil redup, bukan tautan mati. -->
  <span
    v-if="item.disabled"
    class="flex cursor-not-allowed items-center rounded-md py-2.5 text-film-300 opacity-60"
    :class="collapsed ? 'justify-center px-0' : 'gap-3 px-3'"
    aria-disabled="true"
    :title="collapsed ? item.label : undefined"
  >
    <i :class="[item.icon, 'w-5 shrink-0 text-center']" aria-hidden="true" />
    <span :class="collapsed ? 'sr-only' : undefined">{{ item.label }}</span>
    <span v-if="!collapsed" class="ml-auto text-xs">Segera</span>
  </span>

  <NuxtLink v-else v-slot="{ isActive, href, navigate }" :to="item.to" custom>
    <a
      :href="href"
      :aria-current="isActive ? 'page' : undefined"
      class="relative flex items-center rounded-md py-2.5 text-film-100 transition-colors hover:bg-film-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-film-300"
      :class="[
        collapsed ? 'justify-center px-0' : 'gap-3 px-3',
        { 'bg-film-800 text-white': isActive },
      ]"
      :title="collapsed ? item.label : undefined"
      @click="navigate"
    >
      <!-- Penanda halaman aktif: lampu aman menyala di tepi kiri. -->
      <span
        v-if="isActive"
        class="absolute inset-y-2 left-0 w-1 rounded-full bg-safelight"
        aria-hidden="true"
      />
      <i :class="[item.icon, 'w-5 shrink-0 text-center']" aria-hidden="true" />
      <span :class="collapsed ? 'sr-only' : undefined">{{ item.label }}</span>
    </a>
  </NuxtLink>
</template>
