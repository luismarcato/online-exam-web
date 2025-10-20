import api from "@/services/api";
import { useMutation } from "@tanstack/react-query";

export const useFinishSubmission = () => {
  return useMutation({
    mutationFn: async (responseData: {
      examId: string;
      submissionId: number;
      responses:
        | { questionId: number; choiceId: number }[]
        | { questionId: number; reply: string }[];
    }) => {
      const response = await api.post(`/submissions/finish`, responseData);
      return response;
    },
  });
};

