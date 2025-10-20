export interface Submission {
  id: number;
  startDateTime: string;
  endDateTime: string;
  status: string;
  score: number | null;
  exam: {
    title: string;
    teacher: {
      user: {
        name: string;
      };
    };
  };
}

