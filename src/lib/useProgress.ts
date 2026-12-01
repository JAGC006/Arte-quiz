import { useCallback, useState } from "react";
import { createLocalStorageStore, localDateISO, type ProgressState } from "./progress.ts";

const store = createLocalStorageStore(globalThis.localStorage);

export function useProgress() {
  const [state, setState] = useState<ProgressState>(() => store.load());
  const update = useCallback((recipe: (current: ProgressState) => ProgressState) => {
    setState((current) => {
      const next = recipe(current);
      store.save(next);
      return next;
    });
  }, []);
  const today = () => localDateISO(new Date());
  return { state, update, today };
}
