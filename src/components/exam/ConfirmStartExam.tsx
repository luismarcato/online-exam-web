import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useStartExam } from "@/hooks/use-start-exam";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { Button } from "../ui/button";

export default function ConfirmStartExam({ examId }: { examId: number }) {
  const navigate = useNavigate();

  const { mutate } = useStartExam();

  const handleConfirmation = () => {
    mutate(examId, {
      onSuccess: (response) => {
        navigate(
          `/provas/${response.data.exam.publicCode}/envio/${response.data.id}`
        );
      },
      onError: () => {
        toast.error("Falha ao iniciar avaliação");
      },
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size={"sm"}>Iniciar avaliação</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Iniciar a avaliação?</AlertDialogTitle>
          <AlertDialogDescription>
            Após iniciada, a avaliação deverá ser finalizada no prazo
            determinado. Não é permitido fazer pausas durante a realização!
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirmation}>
            Iniciar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

