<script setup lang="ts">
const { exams, summary, pending, error, refresh } = useWorklist();

useHead({ title: "Dashboard" });
</script>

<template>
  <div class="flex flex-col gap-8">
    <PageHeader
      title="Dashboard"
      :description="`Order radiologi pada ${formatLongDate()}.`"
    >
      <template #actions>
        <Button
          label="Muat ulang"
          icon="pi pi-refresh"
          severity="secondary"
          outlined
          :loading="pending"
          @click="refresh()"
        />
      </template>
    </PageHeader>

    <Message v-if="error" severity="error" icon="pi pi-exclamation-circle">
      Daftar order belum bisa dimuat. Pilih Muat ulang, atau hubungi bagian IT
      bila masih gagal.
    </Message>

    <DashboardStatusSummary :summary="summary" />
    <DashboardWorklistTable :exams="exams" :loading="pending" />
  </div>
</template>
