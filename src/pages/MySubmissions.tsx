import { EmptyState } from "@/components/common/EmptyState";
import LoadingScreen from "@/components/common/LoadingScreen";
import { useSubmissions } from "@/hooks/use-submissions";
import { calculateMinutes, formatDateString } from "@/utils/date";
import { CircleAlert, FileCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MySubmissions() {
  const { data: submissions, isLoading } = useSubmissions();

  const navigate = useNavigate();

  const handleNavigate = (submissionId: number) => {
    navigate(`${submissionId}`);
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="max-w-screen-lg w-11/12 mx-auto p-10">
      <h1 className="font-semibold text-2xl mb-10">Meus envios</h1>

      {submissions && submissions.length > 0 ? (
        <ul className="grid grid-cols-2 gap-4">
          {submissions.map((submission) => (
            <li className="col-span-1">
              <button
                className="flex flex-col justify-between border rounded-md shadow px-4 py-2 text-start w-full"
                onClick={() => handleNavigate(submission.id)}
              >
                <h2 className="font-semibold text-lg">
                  {submission.exam.title}
                </h2>
                <hr className="mb-2" />
                <div className="flex justify-between">
                  <div className="grid grid-cols-2 w-full">
                    <span className="text-sm col-span-1">
                      <strong>Data:</strong>{" "}
                      {formatDateString(submission.startDateTime)}
                    </span>
                    <span className="text-sm col-span-1">
                      <strong>Tempo:</strong>{" "}
                      {calculateMinutes(
                        submission.startDateTime,
                        submission.endDateTime
                      )}{" "}
                      min
                    </span>
                    <span className="text-sm col-span-2">
                      <strong>Professor:</strong>{" "}
                      {submission.exam.teacher.user.name}
                    </span>
                  </div>
                  <div
                    className={`flex flex-col items-center border min-w-20 rounded-md py-1 ${
                      submission.score
                        ? submission.score >= 5
                          ? "bg-green-600/10 border-green-600/20"
                          : "bg-red-600/10 border-red-600/20"
                        : "bg-stone-600/10 border-stone-600/20"
                    }`}
                  >
                    <span className="font-semibold leading-none">Nota</span>
                    <span
                      className={`text-xl font-extrabold leading-none ${
                        submission.score
                          ? submission.score >= 5
                            ? "text-green-600"
                            : "text-red-600"
                          : "text-black"
                      }`}
                    >
                      {submission.score ?? "-"}
                    </span>
                  </div>
                </div>
                <div className="flex justify-center mt-2 h-6">
                  {submission.status === "WAITING" && (
                    <span className="flex items-center text-sm border rounded-md py-0.5 px-4 text-yellow-500 border-yellow-500">
                      <CircleAlert className="size-4 stroke-yellow-500 mr-2" />
                      Avaliação com correções pendentes!
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<FileCheck className="w-16 h-16 mb-4 stroke-green-500" />}
          title="Nenhum envio realizado"
          description="Você ainda não realizou nenhuma prova. Assim que fizer um envio, ele aparecerá aqui."
        />
      )}
    </div>
  );
}

