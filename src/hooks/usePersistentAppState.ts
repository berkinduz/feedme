import { useEffect, useState } from "react";
import { STORAGE_KEY } from "../constants";
import { seedData } from "../data/seed";
import { makeInitialState } from "../lib/planner";
import type { AppState } from "../types";

export function usePersistentAppState() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return [state, setState] as const;
}

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return makeInitialState(seedData);
    const parsed = JSON.parse(stored) as AppState;
    const seed = makeInitialState(seedData);
    return {
      ...seed,
      ...parsed,
      mains: parsed.mains ?? seed.mains,
      carbs: parsed.carbs ?? seed.carbs,
      sides: parsed.sides?.filter((item) => item.id !== "s-kefir" && item.name.toLocaleLowerCase("tr") !== "kefir") ?? seed.sides,
      currentWeek: undefined,
    };
  } catch {
    return makeInitialState(seedData);
  }
}
