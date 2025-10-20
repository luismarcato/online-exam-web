import api from "@/services/api";
import type { Submission } from "@/types/submission";
import { useQuery } from "@tanstack/react-query";

export const useSubmissions = () => {
  return useQuery<Submission[]>({
    queryKey: ["submissions"],
    queryFn: async () => {
      const { data } = await api.get(`submissions`);
      return data;
    },
  });
};

