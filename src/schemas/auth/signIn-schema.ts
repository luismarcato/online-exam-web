import { z } from "zod";

export const signInSchema = z.object({
  email: z.email("Digite um email válido."),
  password: z.string().min(1, "Informar uma senha é obrigatório."),
});

export type SignInFormValues = z.infer<typeof signInSchema>;

