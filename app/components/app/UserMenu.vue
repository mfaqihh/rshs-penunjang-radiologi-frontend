<script setup lang="ts">
import { getInitials } from "~/utils/format";

const { user, logout } = useAuth();

const menu = ref<{ toggle: (event: Event) => void } | null>(null);

const menuItems = [
  { label: "Keluar", icon: "pi pi-sign-out", command: () => logout() },
];

function toggleMenu(event: Event) {
  menu.value?.toggle(event);
}
</script>

<template>
  <div v-if="user">
    <button
      type="button"
      class="flex items-center gap-3 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-lightbox focus-visible:outline focus-visible:outline-2 focus-visible:outline-film-600"
      aria-haspopup="true"
      aria-controls="user-menu"
      @click="toggleMenu"
    >
      <Avatar
        :label="getInitials(user.name)"
        shape="circle"
        class="bg-film-700 text-white"
      />
      <span class="hidden min-w-0 max-w-40 truncate text-sm font-medium leading-tight text-ink sm:block">
        {{ user.name }}
      </span>
      <i class="pi pi-chevron-down shrink-0 text-xs text-ink-soft" aria-hidden="true" />
    </button>

    <Menu id="user-menu" ref="menu" :model="menuItems" popup />
  </div>
</template>
