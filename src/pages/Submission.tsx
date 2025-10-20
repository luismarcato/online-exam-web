import LoadingScreen from "@/components/common/LoadingScreen";
import { useSubmissionReview } from "@/hooks/use-submission-review";
import { differenceInMinutes } from "date-fns";
import { Check, X } from "lucide-react";
import { useParams } from "react-router-dom";

export default function SubmissionReview() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading } = useSubmissionReview(id);

  const answerMap =
    data &&
    data.answers.reduce((acc, curr) => {
      if (!acc[curr.questionId]) {
        acc[curr.questionId] = [];
      }
      acc[curr.questionId].push(curr.choice);
      return acc;
    }, {} as Record<number, { id: number; isCorrect: boolean }[]>);

  const pointsForQuestion = (questionId: number, questionValue: number) => {
    const userAnswers = answerMap?.[questionId] || [];

    if (userAnswers.length === 0) return 0;

    const valuePerCorrectChoice = questionValue / userAnswers.length;
    let points = 0;

    for (const answer of userAnswers) {
      if (answer.isCorrect) points += valuePerCorrectChoice;
    }

    if (points % 1 === 0) {
      return points.toString();
    } else {
      return points.toFixed(2);
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="flex flex-col flex-1 space-y-6 items-center p-10">
      {data ? (
        <>
          <h1 className="font-bold text-xl">{data.exam.title} (Revisar)</h1>
          <div className="w-11/12 max-w-screen-lg border p-4 rounded-md shadow">
            <div className="flex justify-between space-x-10">
              <div className="grid grid-cols-2 w-full">
                <span>
                  <strong>Data realização: </strong>
                  {new Date(data.startDateTime).toLocaleDateString()}
                </span>
                <span>
                  <strong>Hora iniciada: </strong>
                  {new Date(data.startDateTime).toLocaleTimeString()}
                </span>
                <span>
                  <strong>Duração Máxima: </strong>
                  {data.exam.duration} minutos
                </span>
                <span>
                  <strong>Tempo utilizado: </strong>
                  {differenceInMinutes(
                    data.endDateTime,
                    data.startDateTime
                  )}{" "}
                  minutos
                </span>
                <span>
                  <strong>Composto por: </strong>
                  {data.exam.questions.length} questões
                </span>
              </div>
              <div className="flex flex-col items-center border rounded-md min-w-32">
                <span className="font-semibold">Nota obtida</span>
                <span className="text-2xl font-bold">{data.score}</span>
              </div>
            </div>
          </div>
          <div className="p-10 border w-11/12 max-w-screen-lg rounded-md shadow shadow-md flex-1 flex flex-col justify-between">
            <div>
              {data.exam.questions.map((question, index) => {
                return (
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                      <p>
                        <strong>{index + 1}. </strong>
                        {question.statement}
                      </p>
                      <span className="border border-black rounded-sm text-xs leading-none px-1 py-0.5">
                        {pointsForQuestion(question.id, question.value)} de{" "}
                        {question.value} ponto(s)
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {question.choices.map((choice, index) => {
                        const userAnswers = answerMap?.[question.id] || [];
                        const answer = userAnswers.find(
                          (a) => a.id === choice.id
                        );

                        return (
                          <li
                            className={`flex items-center justify-between px-4 py-0.5 rounded-md ${
                              answer
                                ? answer.isCorrect
                                  ? "border border-green-500 text-green-500 bg-green-500/5"
                                  : "border border-red-500 text-red-500 bg-red-500/5"
                                : ""
                            }`}
                          >
                            <p>
                              <strong>
                                {String.fromCharCode(65 + index)}.
                              </strong>{" "}
                              {choice.text}
                            </p>
                            {answer ? (
                              answer.isCorrect ? (
                                <Check className="stroke-green-500" />
                              ) : (
                                <X className="stroke-red-500" />
                              )
                            ) : (
                              <></>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div>a</div>
      )}
    </div>
  );
}

