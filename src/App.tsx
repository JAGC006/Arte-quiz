import { Navigate, Route, Routes, useLocation } from "react-router";
import { useEffect } from "react";
import { CreditsPage } from "./components/CreditsPage.tsx";
import { HomePage } from "./components/HomePage.tsx";
import { LessonPage } from "./components/LessonPage.tsx";
import { QuizPage } from "./components/QuizPage.tsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="dia/:day" element={<LessonPage />} />
        <Route path="dia/:day/cuestionario" element={<QuizPage />} />
        <Route path="creditos" element={<CreditsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
