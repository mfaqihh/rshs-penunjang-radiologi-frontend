<script setup lang="ts">
const SITE_NAME = 'Penunjang Radiologi RSHS'

useHead({
  titleTemplate: (title) => (title ? `${title} · ${SITE_NAME}` : SITE_NAME),
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
