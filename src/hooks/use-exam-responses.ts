import type { Exam } from "@/types/exam";
import { useState } from "react";

export function useExamResponses(exam?: Exam) {
  const [responses, setResponses] = useState<Record<number, number[]>>({});

  function handleChoice(choiceId: number) {
    if (!exam) return;

    const question = exam.questions.find((q) =>
      q.choices.some((choice) => choice.id === choiceId)
    );
    if (!question) return;

    setResponses((prev) => {
      const currentChoices = prev[question.id] || [];
      const maxChoices = question.qtdCorrectResponses;
      const alreadyChosen = currentChoices.includes(choiceId);

      let updated: number[];

      if (alreadyChosen) {
        updated = currentChoices.filter((id) => id !== choiceId);
      } else {
        updated =
          currentChoices.length >= maxChoices
            ? maxChoices === 1
              ? [choiceId]
              : [...currentChoices, choiceId].slice(0, maxChoices)
            : [...currentChoices, choiceId];
      }

      if (updated.length === 0) {
        const { [question.id]: _, ...rest } = prev;
        return rest;
      }

      return { ...prev, [question.id]: updated };
    });
  }

  function toArray() {
    return Object.entries(responses).flatMap(([questionId, choiceId]) =>
      choiceId.map((choiceId) => ({
        questionId: Number(questionId),
        choiceId,
      }))
    );
  }

  return { responses, handleChoice, toArray };
}

