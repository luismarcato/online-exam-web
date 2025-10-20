import { z } from "zod";

export const questionSchema = z.object({
  statement: z.string().min(1, "O enunciado é obrigatório."),
  value: z.coerce
    .number<number>()
    .positive("O valor deve ser maior ou igual a zero.")
    .max(100, "O valor máximo permitido é 100."),
  choices: z.array(
    z.object({
      text: z.string().min(1, "O texto da alternativa não pode estar vazio."),
      isCorrect: z.boolean(),
    })
  ),
});

export type QuestionFormValues = z.infer<typeof questionSchema>;

