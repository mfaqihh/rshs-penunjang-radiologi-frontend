<script setup lang="ts">
import type { Exam } from "~/types/exam";
import { MODALITY_LABEL } from "~/utils/exam";

defineProps<{
  exams: Exam[];
  loading?: boolean;
}>();
</script>

<template>
  <section aria-labelledby="worklist-title">
    <h2 id="worklist-title" class="mb-3 text-lg font-bold tracking-tight">
      Order hari ini
    </h2>

    <DataTable :value="exams" data-key="id" :loading="loading" scrollable>
      <template #empty>
        <p class="py-6 text-center text-ink-soft">
          Belum ada order hari ini. Order baru akan muncul di sini.
        </p>
      </template>

      <Column field="orderedAt" header="Jam order" />
      <Column field="mrn" header="No. RM" />
      <Column field="patientName" header="Pasien" />
      <Column header="Pemeriksaan">
        <template #body="{ data }">
          {{ MODALITY_LABEL[data.modality as Exam["modality"]] }},
          {{ data.procedure }}
        </template>
      </Column>
      <Column field="requester" header="Pemohon" />
      <Column header="Status">
        <template #body="{ data }">
          <ExamStatusTag :status="data.status" />
        </template>
      </Column>
    </DataTable>
  </section>
</template>
