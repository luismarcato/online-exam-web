import api from "@/services/api";
import type { Exam } from "@/types/exam";
import { useQuery } from "@tanstack/react-query";

export const useExam = (examId: string | undefined) => {
  return useQuery<Exam>({
    queryKey: ["exam", examId],
    queryFn: async () => {
      const { data } = await api.get(`exams/${examId}`);
      return data;
    },
    enabled: !!examId,
  });
};

