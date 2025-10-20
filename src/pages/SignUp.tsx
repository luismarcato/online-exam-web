import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  signUpSchema,
  type SignUpFormValues,
} from "@/schemas/auth/signUp-schema";
import api from "@/services/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function SignUp() {
  const [isTeacher, setIsTeacher] = useState<boolean>(false);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (formData: SignUpFormValues) => {
    try {
      await api.post(
        `auth/register/${isTeacher ? "teacher" : "student"}`,
        formData
      );

      navigate("/entrar");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Erro ao criar conta");
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-5xl h-[700px] items-center justify-center border rounded-xl">
        <div className="flex flex-col items-center justify-center bg-white w-full h-full rounded-l-xl">
          <div className="max-w-md p-12 w-full">
            <h1 className="text-center font-bold text-3xl mb-2">
              Cadastrar-se
            </h1>
            <p className="text-gray-500 text-center mb-10">
              Para acessar o sistema é necessário realizar um breve cadastro
              abaixo.
            </p>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="w-full space-y-4"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Senha</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirmar senha</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormItem className="flex justify-between items-center">
                  <Label htmlFor="teacher-selector">Você é um professor?</Label>
                  <Switch
                    id="teacher-selector"
                    checked={isTeacher}
                    onCheckedChange={setIsTeacher}
                  />
                </FormItem>
                <Button className="w-full mt-10" size={"lg"} type="submit">
                  Cadastrar-se
                </Button>
                <p className="text-sm text-center">
                  Já tem uma conta?{" "}
                  <Link to={"/entrar"} className="underline text-blue-500">
                    Conectar-se
                  </Link>
                </p>
              </form>
            </Form>
          </div>
        </div>

        <div className="flex relative h-full w-full max-w-xs rounded-r-xl">
          <img
            src="student_with_books.jpg"
            alt="Estudante segurando livros"
            className="absolute inset-0 h-full w-full object-cover rounded-r-xl"
          />
          <div className="absolute bottom-10 left-10 text-white max-w-sm">
            <p className="text-xl font-medium italic">
              “O caminho para o sucesso pode estar atrás de um livro, sempre que
              possível leia!.”
            </p>
            <p className="mt-3 text-sm font-light">
              Luis E. Marcato
              <br />
              <span className="opacity-80">Desenvolvedor do projeto</span>
            </p>
          </div>
          <div className="absolute top-8 left-8 text-2xl font-bold text-white">
            OnlineExam
          </div>
        </div>
      </div>
    </div>
  );
}

