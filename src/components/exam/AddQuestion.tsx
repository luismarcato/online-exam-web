import { MessageCircleWarningIcon, PlusCircle, Trash } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  questionSchema,
  type QuestionFormValues,
} from "@/schemas/exam/question-schema";
import { toast } from "sonner";
import { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";

export default function AddQuestion({
  onAddQuestion,
  open,
  onOpenChange,
}: {
  onAddQuestion: (question: {
    statement: string;
    value: number;
    choices: { text: string; isCorrect: boolean }[];
  }) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm<QuestionFormValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      statement: "",
      value: 0,
      choices: [],
    },
  });

  const { fields, remove, append } = useFieldArray({
    control: form.control,
    name: "choices",
  });

  const [text, setText] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  const handleAddChoice = () => {
    if (!text) {
      toast.error("O texto da alternativa é obrigatório");
      return;
    }

    append({ text, isCorrect });

    setText("");
    setIsCorrect(false);
  };

  const handleRemoveChoice = (choiceIndex: number) => {
    remove(choiceIndex);
  };

  const onSubmit = (formData: QuestionFormValues) => {
    onAddQuestion(formData);

    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar questão</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="statement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Texto da questão</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex: Qual o resultado da expressão: 8 x 64"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Ex: 2 (pontos)" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col space-y-2">
              <h2 className="text-sm font-semibold">Gerenciar alternativas</h2>
              <div className="flex space-x-2">
                <div className="border py-4 px-2 rounded-md w-full space-y-4 shadow">
                  <FormItem>
                    <Label>Texto</Label>
                    <Input
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Ex: A expressão resulta em 128"
                    />
                  </FormItem>
                  <FormItem className="flex items-center justify-between">
                    <Label>Alternativa correta?</Label>
                    <Switch
                      checked={isCorrect}
                      onCheckedChange={(val) => setIsCorrect(val)}
                    />
                  </FormItem>
                </div>
                <div className="flex">
                  <Button
                    onClick={handleAddChoice}
                    type="button"
                    className="h-full"
                  >
                    <PlusCircle className="size-6" />
                  </Button>
                </div>
              </div>
              {fields.length > 0 ? (
                <>
                  <span className="italic text-gray-600 text-sm leading-none">
                    Total de {fields.length} alternativa(s) com{" "}
                    {fields.filter((choice) => choice.isCorrect).length}{" "}
                    correta(s)
                  </span>
                  <ul className="space-y-1">
                    {fields.map((choice, index) => (
                      <li className="flex items-center">
                        <div className="flex items-center w-full">
                          <div
                            className={`border w-8 text-center text-white font-semibold py-1 rounded-l-md ${
                              choice.isCorrect
                                ? "bg-green-600 border-green-600"
                                : "bg-red-600 border-red-600"
                            }`}
                          >
                            {String.fromCharCode(65 + index)}
                          </div>
                          <div className="border w-full py-1 rounded-r-md px-2 shadow">
                            <span>{choice.text}</span>
                          </div>
                        </div>
                        <Button
                          variant={"ghost"}
                          type={"button"}
                          size={"icon"}
                          onClick={() => handleRemoveChoice(index)}
                        >
                          <Trash className="size-5 stroke-red-600" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="flex items-center border border-yellow-500 bg-yellow-500/10 rounded-md px-4 py-2">
                  <div className="mr-4">
                    <MessageCircleWarningIcon className="stroke-yellow-500" />
                  </div>
                  <p className="text-yellow-500">
                    Se nenhuma alternativa for adiciona, essa questão será do
                    tipo dissertativa!
                  </p>
                </div>
              )}
            </div>
            <DialogFooter className="sm:justify-center">
              <DialogClose asChild>
                <Button type="button" variant={"outline"}>
                  Cancelar
                </Button>
              </DialogClose>
              <Button type="submit">Adicionar</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

