export interface ExamPending {
  id: number;
  publicCode: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  duration: number;
  _count: {
    questions: number;
  };
  teacher: {
    user: {
      name: string;
    };
  };
}

