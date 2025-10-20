export interface SubmissionReview {
  id: number;
  startDateTime: string;
  endDateTime: string;
  score: number;
  exam: {
    title: string;
    duration: number;
    teacher: {
      user: {
        name: string;
      };
    };
    questions: {
      id: number;
      statement: string;
      value: number;
      type: string;
      choices: {
        id: number;
        text: string;
      }[];
    }[];
  };
  answers: {
    questionId: number;
    choiceId: number;
    choice: {
      id: number;
      isCorrect: boolean;
    };
  }[];
}
