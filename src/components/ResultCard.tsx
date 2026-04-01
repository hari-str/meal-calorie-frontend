"use client";

import type { CalorieResponse } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ResultCardProps {
  result: CalorieResponse;
}

function MacroRow({
  label,
  value,
  unit = "g",
}: {
  label: string;
  value: number;
  unit?: string;
}) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value.toFixed(1)}{unit}</span>
    </div>
  );
}

export function ResultCard({ result }: ResultCardProps) {
  const { macronutrients_per_serving, total_macronutrients } = result;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="capitalize">{result.dish_name}</CardTitle>
        <CardDescription>
          {result.servings} serving{result.servings !== 1 ? "s" : ""} •{" "}
          {result.source}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-4">
          <div>
            <p className="text-sm text-muted-foreground">Per Serving</p>
            <p className="text-2xl font-bold">{result.calories_per_serving}</p>
            <p className="text-sm text-muted-foreground">calories</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold">{result.total_calories}</p>
            <p className="text-sm text-muted-foreground">calories</p>
          </div>
        </div>

        <div>
          <h4 className="mb-2 font-medium">Macronutrients per serving</h4>
          <div className="space-y-0 divide-y divide-border">
            <MacroRow label="Protein" value={macronutrients_per_serving.protein} />
            <MacroRow label="Total Fat" value={macronutrients_per_serving.total_fat} />
            <MacroRow label="Carbohydrates" value={macronutrients_per_serving.carbohydrates} />
            {macronutrients_per_serving.fiber !== undefined && (
              <MacroRow label="Fiber" value={macronutrients_per_serving.fiber} />
            )}
            {macronutrients_per_serving.sugars !== undefined && (
              <MacroRow label="Sugars" value={macronutrients_per_serving.sugars} />
            )}
            {macronutrients_per_serving.saturated_fat !== undefined && (
              <MacroRow label="Saturated Fat" value={macronutrients_per_serving.saturated_fat} />
            )}
          </div>
        </div>

        <div>
          <h4 className="mb-2 font-medium">Total macronutrients</h4>
          <div className="space-y-0 divide-y divide-border">
            <MacroRow label="Protein" value={total_macronutrients.protein} />
            <MacroRow label="Total Fat" value={total_macronutrients.total_fat} />
            <MacroRow label="Carbohydrates" value={total_macronutrients.carbohydrates} />
            {total_macronutrients.fiber !== undefined && (
              <MacroRow label="Fiber" value={total_macronutrients.fiber} />
            )}
            {total_macronutrients.sugars !== undefined && (
              <MacroRow label="Sugars" value={total_macronutrients.sugars} />
            )}
            {total_macronutrients.saturated_fat !== undefined && (
              <MacroRow label="Saturated Fat" value={total_macronutrients.saturated_fat} />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
