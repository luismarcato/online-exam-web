import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .min(1, "Nome é obrigatório.")
      .max(50, "O nome não pode ter mais de 50 caracteres."),
    email: z.email("Digite um email válido."),
    password: z
      .string()
      .min(6, "A senha deve ter pelo menos 6 caracteres.")
      .max(30, "A senha não pode conter mais de 64 caracteres."),
    confirmPassword: z.string().min(1, "Confirme sua senha."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas devem ser iguais.",
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;

