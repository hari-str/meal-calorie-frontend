"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { MealForm } from "@/components/MealForm";
import { ResultCard } from "@/components/ResultCard";
import { MealHistoryTable } from "@/components/MealHistoryTable";
import { Button } from "@/components/ui/button";
import { getCalories } from "@/lib/api";
import { useMealStore } from "@/stores/mealStore";
import type { ApiError } from "@/types";
import type { CalorieLookupInput } from "@/lib/validations";

export default function CaloriesPage() {
  useAuthGuard();

  const lastResult = useMealStore((s) => s.lastResult);
  const history = useMealStore((s) => s.history);
  const setLastResult = useMealStore((s) => s.setLastResult);
  const addToHistory = useMealStore((s) => s.addToHistory);
  const clearHistory = useMealStore((s) => s.clearHistory);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryAfter, setRetryAfter] = useState<number | undefined>(undefined);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(data: CalorieLookupInput) {
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setRetryAfter(undefined);

    try {
      const result = await getCalories({
        dish_name: data.dish_name.trim(),
        servings: data.servings,
      });
      setLastResult(result);
      addToHistory(result);
      setSuccess("Nutrition data loaded successfully.");
    } catch (e) {
      const maybeApiError = e as Partial<ApiError> | unknown;
      const message =
        typeof (maybeApiError as Partial<ApiError>).message === "string"
          ? (maybeApiError as Partial<ApiError>).message
          : e instanceof Error
            ? e.message
            : "An error occurred";
      setError(message || "An error occurred");

      const ra = (maybeApiError as Partial<ApiError>).retryAfter;
      if (typeof ra === "number") setRetryAfter(ra);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold">Calories</h1>
          <p className="mt-1 text-muted-foreground">
            Look up calories and macros for a dish.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              Back to Dashboard
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              clearHistory();
              setLastResult(null);
            }}
            disabled={history.length === 0 && !lastResult}
          >
            Clear
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <MealForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          error={error}
          retryAfter={retryAfter}
        />
        {lastResult ? (
          <ResultCard result={lastResult} />
        ) : (
          <div className="rounded-xl border bg-muted/10 p-6 text-sm text-muted-foreground">
            Your results will appear here after you search.
          </div>
        )}
      </div>

      {success && !error && (
        <div className="rounded-lg border bg-muted/10 p-3 text-sm">
          {success}
        </div>
      )}

      <MealHistoryTable history={history} />
    </div>
  );
}

