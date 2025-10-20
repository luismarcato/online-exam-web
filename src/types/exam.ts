export interface Exam {
  id: number;
  title: string;
  description?: string;
  duration: number;
  questions: {
    id: number;
    statement: string;
    value: number;
    qtdCorrectResponses: number;
    choices: {
      id: number;
      text: string;
    }[];
  }[];
}
