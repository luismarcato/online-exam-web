import api from "@/services/api";
import type { StartSubmissionResponse } from "@/types/start-submission-response";
import { useMutation } from "@tanstack/react-query";

export const useStartExam = () => {
  return useMutation({
    mutationFn: async (examId: number) => {
      const response = await api.post<StartSubmissionResponse>("submissions", {
        examId,
      });
      return response;
    },
  });
};

