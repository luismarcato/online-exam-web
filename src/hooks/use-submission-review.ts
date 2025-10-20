import api from "@/services/api";
import type { SubmissionReview } from "@/types/submission-review";
import { useQuery } from "@tanstack/react-query";

export const useSubmissionReview = (submissionId: string | undefined) => {
  return useQuery<SubmissionReview>({
    queryKey: ["submission", submissionId],
    queryFn: async () => {
      const { data } = await api.get(`submissions/${submissionId}`);
      return data;
    },
    enabled: !!submissionId,
  });
};

