import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, SearchXIcon } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { useFinishSubmission } from "@/hooks/use-finish-submission";
import { useExam } from "@/hooks/use-exam";
import { useExamResponses } from "@/hooks/use-exam-responses";
import LoadingScreen from "@/components/common/LoadingScreen";

export default function Exam() {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [replyResponses, setReplyResponses] = useState<Record<number, string>>(
    {}
  );

  const navigate = useNavigate();
  const { examId, submissionId } = useParams<{
    examId: string;
    submissionId: string;
  }>();

  const { data: exam, isLoading } = useExam(examId);
  const { responses, handleChoice, toArray } = useExamResponses(exam);
  const { mutate } = useFinishSubmission();

  if (isLoading) return <LoadingScreen />;

  const handleSubmission = () => {
    if (!submissionId || !examId) return;

    mutate(
      { examId, submissionId: Number(submissionId), responses: toArray() },
      {
        onSuccess: (response) => {
          navigate(`/envios/${response.data.id}`);
        },
        onError: () => {
          toast.error("Falha ao enviar avaliação");
        },
      }
    );
  };

  return (
    <div className="flex flex-col flex-1 space-y-6 items-center p-10">
      {exam ? (
        <>
          <div className="w-11/12 max-w-screen-lg border p-4 rounded-md">
            <h1 className="text-center font-semibold text-2xl">{exam.title}</h1>
            <p className="text-center">{exam.description}</p>
            <div className="flex justify-around">
              <span>
                <strong>Duração: </strong>
                {exam.duration} minutos
              </span>
              <span>
                <strong>Composto por: </strong>
                {exam.questions.length} questões
              </span>
            </div>
          </div>
          <div className="p-10 border w-11/12 max-w-screen-lg rounded-md shadow shadow-md flex-1 flex flex-col justify-between select-none">
            <div>
              <div className="flex items-center justify-center space-x-1 mb-6 h-20">
                {Array.from({ length: exam.questions.length }).map(
                  (_, index) => (
                    <button
                      className={`py-1 border w-8 cursor-pointer font-bold rounded-md ${
                        currentQuestion - 1 === index
                          ? "bg-black/90 border-black text-white"
                          : responses[exam.questions[index].id] ||
                            replyResponses[exam.questions[index].id]
                          ? "text-black border-black bg-black/10"
                          : "text-zinc-300"
                      }`}
                      onClick={() => setCurrentQuestion(index + 1)}
                    >
                      {index + 1}
                    </button>
                  )
                )}
              </div>
              <hr />
              <div className="flex-1 flex flex-col justify-between mt-6">
                <div className="flex flex-col justify-between">
                  <div className="flex justify-between">
                    <span className="font-semibold">
                      Pergunta {currentQuestion}
                    </span>
                    <span className="font-semibold">
                      {exam.questions[currentQuestion - 1].value} ponto(s).
                    </span>
                  </div>
                  <p className="min-h-20">
                    {exam.questions[currentQuestion - 1].statement}
                  </p>
                  <span className="text-zinc-500 italic mb-1 text-sm">
                    {exam.questions[currentQuestion - 1].qtdCorrectResponses > 0
                      ? `Selecione ${
                          exam.questions[currentQuestion - 1]
                            .qtdCorrectResponses
                        } alternativa(s)`
                      : "Escreva sua resposta abaixo"}
                  </span>
                  {exam.questions[currentQuestion - 1].qtdCorrectResponses >
                  0 ? (
                    <ul className="flex flex-col space-y-1">
                      {exam.questions[currentQuestion - 1].choices.map(
                        (choice, index) => {
                          const questionId =
                            exam.questions[currentQuestion - 1].id;
                          const selectedChoices = responses[questionId] || [];
                          const isSelected = selectedChoices.includes(
                            choice.id
                          );

                          return (
                            <li
                              key={choice.id}
                              className={`flex items-center border rounded-md cursor-pointer ${
                                isSelected ? "border-black" : ""
                              }`}
                              onClick={() => handleChoice(choice.id)}
                            >
                              <div
                                className={`flex items-center justify-center size-8 rounded-l-sm p-5 ${
                                  isSelected
                                    ? "bg-black text-white font-semibold"
                                    : "bg-stone-200"
                                }`}
                              >
                                {String.fromCharCode(65 + index)}
                              </div>
                              <div>
                                <span
                                  className={`ml-4 ${
                                    isSelected ? "font-semibold" : ""
                                  }`}
                                >
                                  {choice.text}
                                </span>
                              </div>
                            </li>
                          );
                        }
                      )}
                    </ul>
                  ) : (
                    <Textarea
                      rows={6}
                      placeholder="A resposta é..."
                      value={
                        replyResponses[
                          exam.questions[currentQuestion - 1].id
                        ] ?? ""
                      }
                      onChange={(e) => {
                        const questionId =
                          exam.questions[currentQuestion - 1].id;

                        const value = e.target.value;

                        setReplyResponses((prev) => {
                          if (value === "") {
                            const { [questionId]: _, ...rest } = prev;
                            return rest;
                          }
                          return { ...prev, [questionId]: value };
                        });
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center h-20 space-x-4">
              <Button
                onClick={() => setCurrentQuestion((prev) => prev - 1)}
                disabled={currentQuestion <= 1}
                variant={"secondary"}
              >
                <span className="flex">
                  <ArrowLeft className="size-5 mr-2" /> Anterior
                </span>
              </Button>

              <Button
                disabled={
                  Object.keys(responses).length +
                    Object.keys(replyResponses).length <
                  exam.questions.length
                }
                onClick={handleSubmission}
              >
                Finalizar avaliação
              </Button>

              <Button
                onClick={() => setCurrentQuestion((prev) => prev + 1)}
                disabled={currentQuestion === exam.questions.length}
                variant={"secondary"}
              >
                <span className="flex">
                  Próxima
                  <ArrowRight className="size-5 ml-2" />
                </span>
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col p-10 items-center border rounded-md my-auto min-h-60 shadow">
          <SearchXIcon className="size-24" />
          <span className="text-lg font-bold">Prova não encontrada!</span>
          <p className="mb-10">
            Desculpe, não encontramos essa prova. Por favor selecione novamente
            a prova que deseja realizar dentro do sistema.
          </p>
          <Link to={"/"}>
            <Button size={"lg"}>Início</Button>
          </Link>
        </div>
      )}
    </div>
  );
}

