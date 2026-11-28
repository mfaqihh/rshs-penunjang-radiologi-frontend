<script setup lang="ts">
import type { ExamSummary } from "~/types/exam";
import {
  EXAM_STATUS_COLOR,
  EXAM_STATUS_LABEL,
  EXAM_STATUS_ORDER,
} from "~/utils/exam";

const props = defineProps<{ summary: ExamSummary }>();

// Bilah hanya gambar; ringkasan teksnya untuk pembaca layar.
const barLabel = computed(() =>
  EXAM_STATUS_ORDER.map(
    (status) => `${EXAM_STATUS_LABEL[status]} ${props.summary.counts[status]}`,
  ).join(", "),
);
</script>

<template>
  <section
    class="rounded-lg border border-film-100 bg-white p-6"
    aria-labelledby="summary-title"
  >
    <h2 id="summary-title" class="text-lg font-bold tracking-tight">
      Status order hari ini
    </h2>
    <p class="mt-1 text-ink-soft">{{ summary.total }} order masuk.</p>

    <div
      class="mt-5 flex h-3 gap-px overflow-hidden rounded-full bg-film-50"
      role="img"
      :aria-label="barLabel"
    >
      <div
        v-for="status in EXAM_STATUS_ORDER"
        :key="status"
        :style="{
          flexGrow: summary.counts[status],
          flexBasis: 0,
          backgroundColor: EXAM_STATUS_COLOR[status],
        }"
      />
    </div>

    <dl class="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
      <div
        v-for="status in EXAM_STATUS_ORDER"
        :key="status"
        class="flex items-start gap-3"
      >
        <span
          class="mt-1.5 size-3 shrink-0 rounded-sm"
          :style="{ backgroundColor: EXAM_STATUS_COLOR[status] }"
          aria-hidden="true"
        />
        <div>
          <dt class="text-sm text-ink-soft">{{ EXAM_STATUS_LABEL[status] }}</dt>
          <dd class="text-2xl font-bold tabular-nums">
            {{ summary.counts[status] }}
          </dd>
        </div>
      </div>
    </dl>
  </section>
</template>
