import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFieldArray, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { MessageCircleWarning } from "lucide-react";
import { examSchema, type ExamFormValues } from "@/schemas/exam/exam-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { InputMask } from "@react-input/mask";
import { useExamCreate } from "@/hooks/use-exam-create";
import AddQuestion from "@/components/exam/AddQuestion";

export default function CreateExam() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      title: "",
      description: "",
      duration: 0,
      startDate: "",
      endDate: "",
      questions: [],
    },
  });

  const { fields, append } = useFieldArray({
    control: form.control,
    name: "questions",
  });

  const handleAddQuestion = (question: {
    statement: string;
    value: number;
    choices: { text: string; isCorrect: boolean }[];
  }) => {
    append(question);
  };

  const { mutate } = useExamCreate();

  const onSubmit = (formData: ExamFormValues) => {
    mutate(formData);
  };

  return (
    <div className="flex flex-col max-w-screen-lg w-11/12 mx-auto p-10 flex-1">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col flex-1 justify-between"
        >
          <div className="flex flex-col">
            <h1 className="font-semibold text-2xl mb-10">Criar avaliação</h1>
            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="col-span-3">
                    <FormLabel>Título</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Avaliação de Conhecimentos Gerais - Prova 1"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="col-span-3">
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ex: Essa avaliação tem como objetivo compor a nota do primeiro semestre do curso..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duração limite (min)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Liberar em</FormLabel>
                    <FormControl>
                      <InputMask
                        mask="__/__/____"
                        replacement={{ _: /\d/ }}
                        {...field}
                        component={Input}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bloquear em</FormLabel>
                    <FormControl>
                      <InputMask
                        mask="__/__/____"
                        replacement={{ _: /\d/ }}
                        {...field}
                        component={Input}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="border p-6 rounded-md mt-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Lista de questões ({fields.length})
                </h2>
                <Button type="button" onClick={() => setIsDialogOpen(true)}>
                  Adicionar questão
                </Button>
              </div>

              <hr className="my-4" />

              <ul className="overflow-y-auto h-[340px] px-6">
                {fields.length > 0 ? (
                  fields.map((question, index) => (
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-2">
                        <p>
                          <strong>{index + 1}. </strong>
                          {question.statement}
                        </p>
                        <span className="border border-black rounded-sm text-xs leading-none px-1 py-0.5">
                          {question.value} ponto(s)
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {question.choices.map((choice, index) => {
                          return (
                            <li
                              className={`flex items-center justify-between px-4 py-0.5 rounded-md`}
                            >
                              <p>
                                <strong>
                                  {String.fromCharCode(65 + index)}.
                                </strong>{" "}
                                {choice.text}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center border border-yellow-500 bg-yellow-500/10 rounded-md p-4 h-full justify-center">
                    <MessageCircleWarning className="size-12 stroke-yellow-500" />
                    <span className="text-center text-yellow-500">
                      Ainda não foram adicionadas questões para essa avaliação!
                    </span>
                  </div>
                )}
              </ul>
            </div>
          </div>
          <div className="flex items-center justify-center h-20">
            <Button type="submit" size={"lg"}>
              Criar avaliação
            </Button>
          </div>
        </form>
      </Form>
      <AddQuestion
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddQuestion={handleAddQuestion}
      />
    </div>
  );
}

