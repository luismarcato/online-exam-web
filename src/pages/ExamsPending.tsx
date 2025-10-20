import { EmptyState } from "@/components/common/EmptyState";
import LoadingScreen from "@/components/common/LoadingScreen";
import ConfirmStartExam from "@/components/exam/ConfirmStartExam";
import { useExamsPending } from "@/hooks/use-exams-pending";
import { formatDateString } from "@/utils/date";
import { Clock, FileCheck, FileQuestionMark } from "lucide-react";

export default function ExamsPending() {
  const { data: examsPending, isLoading } = useExamsPending();

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="max-w-screen-lg w-11/12 mx-auto p-10">
      <h1 className="font-semibold text-2xl mb-10">Provas pendentes</h1>

      {examsPending && examsPending.length > 0 ? (
        <ul className="grid grid-cols-2 gap-4">
          {examsPending.map((examPending) => (
            <li className="col-span-1">
              <button
                className="flex flex-col justify-between border rounded-md shadow px-4 py-2 text-start w-full"
                key={examPending.id}
              >
                <h2 className="font-semibold text-lg text-center">
                  {examPending.title}
                </h2>
                <hr className="mb-2" />
                <div className="grid grid-cols-2 gap-2 text-sm mb-4 text-center">
                  <p className="col-span-2">{examPending.description}</p>
                  <span>
                    <strong>Professor:</strong> {examPending.teacher.user.name}
                  </span>
                  <span>
                    <strong>Data limite:</strong>{" "}
                    {formatDateString(examPending.endDate)}
                  </span>
                  <div className="flex items-center justify-center">
                    <Clock className="mr-2 w-4 h-4" />
                    <span>{examPending.duration} min</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <FileQuestionMark className="mr-2 w-4 h-4" />
                    <span>{examPending._count.questions} pergunta(s)</span>
                  </div>
                </div>
                <ConfirmStartExam examId={examPending.id} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<FileCheck className="w-16 h-16 mb-4 stroke-green-500" />}
          title="Nenhuma prova pendente"
          description="Você concluiu todas as provas disponíveis. Volte mais tarde para
            verificar novas atividades."
        />
      )}
    </div>
  );
}

