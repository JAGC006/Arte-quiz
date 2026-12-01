import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  loadProgress,
  saveProgress,
  type StoredProgress,
} from "./lib/progress";

interface ProgressApi {
  progress: StoredProgress;
  update: (change: (progress: StoredProgress) => StoredProgress) => void;
}

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const update = useCallback((change: (current: StoredProgress) => StoredProgress) => {
    setProgress((current) => {
      const next = change(current);
      saveProgress(next);
      return next;
    });
  }, []);
  const value = useMemo(() => ({ progress, update }), [progress, update]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("El avance no está disponible.");
  return value;
}
