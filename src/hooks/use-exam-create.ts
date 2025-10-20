import type { ExamFormValues } from "@/schemas/exam/exam-schema";
import api from "@/services/api";
import { useMutation } from "@tanstack/react-query";

export const useExamCreate = () => {
  return useMutation({
    mutationFn: async (examData: ExamFormValues) => {
      const response = api.post("exams", examData);
      return response;
    },
  });
};

