<script setup lang="ts">
// Halaman akar hanya meneruskan ke beranda. Middleware global mengarahkan
// ke /login bila belum masuk.
await navigateTo(DEFAULT_HOME, { replace: true })
</script>

<template>
  <div />
</template>
