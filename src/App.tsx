import { useEffect } from "react";
import { CreditsScreen } from "./components/CreditsScreen";
import { DayScreen } from "./components/DayScreen";
import { HomeScreen } from "./components/HomeScreen";
import { Shell } from "./components/Shell";
import { ProgressProvider } from "./progress-context";
import { usePath } from "./router";

function Screens() {
  const path = usePath();

  useEffect(() => {
    if (path === "/" || path === "/creditos") document.title = path === "/" ? "Arte" : "Créditos · Arte";
  }, [path]);

  const quiz = /^\/dia\/(\d+)\/cuestionario$/.exec(path);
  const lesson = /^\/dia\/(\d+)$/.exec(path);

  return (
    <Shell>
      {path === "/creditos" ? (
        <CreditsScreen />
      ) : quiz ? (
        <DayScreen dayNumber={Number(quiz[1])} mode="quiz" />
      ) : lesson ? (
        <DayScreen dayNumber={Number(lesson[1])} mode="lesson" />
      ) : (
        <HomeScreen />
      )}
    </Shell>
  );
}

export function App() {
  return (
    <ProgressProvider>
      <Screens />
    </ProgressProvider>
  );
}
