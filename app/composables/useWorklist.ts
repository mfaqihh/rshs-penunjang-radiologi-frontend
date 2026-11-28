import { examService } from "~/services/exam.service";
import type { Exam, ExamStatus, ExamSummary } from "~/types/exam";

type StatusCounts = Record<ExamStatus, number>;

const emptyCounts = (): StatusCounts =>
  Object.fromEntries(
    EXAM_STATUS_ORDER.map((status) => [status, 0]),
  ) as StatusCounts;

/** Order radiologi hari ini beserta ringkasan jumlah per status. */
export const useWorklist = () => {
  const { data, pending, error, refresh } = useAsyncData<Exam[]>(
    "worklist-today",
    () => examService.listToday(),
    { default: () => [] },
  );

  const exams = computed<Exam[]>(() => data.value ?? []);

  const summary = computed<ExamSummary>(() => ({
    total: exams.value.length,
    counts: exams.value.reduce<StatusCounts>(
      (counts, exam) => ({ ...counts, [exam.status]: counts[exam.status] + 1 }),
      emptyCounts(),
    ),
  }));

  return { exams, summary, pending, error, refresh };
};
