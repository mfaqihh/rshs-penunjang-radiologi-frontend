<script setup lang="ts">
definePageMeta({ layout: "auth", auth: false });
useHead({ title: "Masuk" });
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold tracking-tight text-ink">Masuk</h1>
    <p class="mt-2 text-ink-soft">Gunakan akun staf unit radiologi Anda.</p>

    <AuthLoginForm class="mt-8" />

    <p class="mt-8 text-sm text-ink-soft">
      Lupa kata sandi? Hubungi bagian IT rumah sakit.
    </p>
  </div>
</template>
