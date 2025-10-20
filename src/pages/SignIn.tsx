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
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signInSchema,
  type SignInFormValues,
} from "@/schemas/auth/signIn-schema";

export default function SignIn() {
  const { signIn } = useAuth();

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData: SignInFormValues) => {
    try {
      await signIn({ email: formData.email, password: formData.password });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Erro ao fazer login");
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-5xl h-[600px] items-center justify-center border rounded-xl">
        <div className="flex relative h-full w-full max-w-xs rounded-l-xl">
          <img
            src="students.jpg"
            alt="Imagem com estudantes em ambiente de avaliação"
            className="absolute inset-0 h-full w-full object-cover rounded-l-xl"
          />
          <div className="absolute bottom-10 left-10 text-white max-w-sm">
            <p className="text-xl font-medium italic">
              “Os desafios de verdade só aparecem durante a fase de construção.”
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
        <div className="flex flex-col items-center justify-center bg-white w-full h-full rounded-r-xl">
          <div className="max-w-md p-12 w-full">
            <h1 className="text-center font-bold text-3xl mb-2">
              Seja bem vindo de volta.
            </h1>
            <p className="text-gray-500 text-center mb-10">
              Uma maneira simplificada de gerenciar avaliações dentro da
              internet.
            </p>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="w-full space-y-4"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} />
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
                <Button className="w-full mt-10" size={"lg"} type="submit">
                  Entrar
                </Button>
                <p className="text-sm text-center">
                  Não tem uma conta?{" "}
                  <Link to={"/registrar"} className="underline text-blue-500">
                    Registre-se
                  </Link>
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

