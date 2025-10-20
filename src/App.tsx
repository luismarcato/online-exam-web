import { Route, Routes } from "react-router-dom";
import Exam from "./pages/Exam";
import Base from "./components/layout/Base";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import MySubmissions from "./pages/MySubmissions";
import ExamsPending from "./pages/ExamsPending";
import CreateExam from "./pages/CreateExam";
import SubmissionReview from "./pages/Submission";
import PrivateRoute from "./components/common/PrivateRoute";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/registrar" element={<SignUp />} />
      <Route path="/entrar" element={<SignIn />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <Base />
          </PrivateRoute>
        }
      >
        <Route path="/provas" element={<ExamsPending />} />
        <Route path="/provas/criar" element={<CreateExam />} />
        <Route path="/provas/:examId/envio/:submissionId" element={<Exam />} />
        <Route path="/envios" element={<MySubmissions />} />
        <Route path="/envios/:id" element={<SubmissionReview />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

