import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CalorieResponse, MealHistoryItem } from "@/types";

interface MealState {
  lastResult: CalorieResponse | null;
  history: MealHistoryItem[];
  setLastResult: (result: CalorieResponse | null) => void;
  addToHistory: (result: CalorieResponse) => void;
  clearHistory: () => void;
}

export const useMealStore = create<MealState>()(
  persist(
    (set) => ({
      lastResult: null,
      history: [],
      setLastResult: (result) => set({ lastResult: result }),
      addToHistory: (result) =>
        set((state) => ({
          history: [
            {
              id: crypto.randomUUID(),
              dish_name: result.dish_name,
              servings: result.servings,
              total_calories: result.total_calories,
              searchedAt: new Date().toISOString(),
            },
            ...state.history.slice(0, 49),
          ],
        })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: "meal-calorie-history",
      partialize: (state) => ({ history: state.history }),
    }
  )
);
