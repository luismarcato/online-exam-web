import api from "@/services/api";
import type { ExamPending } from "@/types/exam-pending";
import { useQuery } from "@tanstack/react-query";

export const useExamsPending = () => {
  return useQuery<ExamPending[]>({
    queryKey: ["exams-pending"],
    queryFn: async () => {
      const { data } = await api.get(`exams`);
      return data;
    },
  });
};

