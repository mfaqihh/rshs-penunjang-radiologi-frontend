<script setup lang="ts">
// Dipanggil sebagai <ExamStatusTag>. Satu tempat untuk label dan warna status order.
import type { ExamStatus } from "~/types/exam";
import { EXAM_STATUS_LABEL, EXAM_STATUS_SEVERITY } from "~/utils/exam";

defineProps<{ status: ExamStatus }>();
</script>

<template>
  <Tag
    :value="EXAM_STATUS_LABEL[status]"
    :severity="EXAM_STATUS_SEVERITY[status]"
  />
</template>
