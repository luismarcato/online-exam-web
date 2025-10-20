import { z } from "zod";
import { questionSchema } from "./question-schema";
import { parseToISO } from "@/utils/date";

export const examSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  description: z.string().optional(),
  startDate: z
    .string()
    .min(1, "A data inicial é obrigatória.")
    .refine(
      (val) => /^\d{2}\/\d{2}\/\d{4}$/.test(val),
      "Formato inválido (DD/MM/AAAA)"
    )
    .transform(parseToISO),
  endDate: z
    .string()
    .min(1, "A data final é obrigatória.")
    .refine(
      (val) => /^\d{2}\/\d{2}\/\d{4}$/.test(val),
      "Formato inválido (DD/MM/AAAA)"
    )
    .transform(parseToISO),
  duration: z.coerce
    .number<number>()
    .positive("A duração deve ser maior que zero."),
  questions: z.array(questionSchema),
});

export type ExamFormValues = z.infer<typeof examSchema>;

