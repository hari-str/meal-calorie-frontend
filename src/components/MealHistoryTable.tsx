'use client';

import type { MealHistoryItem } from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface MealHistoryTableProps {
  history: MealHistoryItem[];
}

export function MealHistoryTable({ history }: MealHistoryTableProps) {
  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Searches</CardTitle>
          <CardDescription>
            Your calorie lookup history will appear here
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No searches yet. Try looking up a dish on the Calories page.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Searches</CardTitle>
        <CardDescription>
          Your last {history.length} calorie lookups
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-md border bg-background/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="px-3 py-2.5 text-left font-medium">Dish</th>
                <th className="px-3 py-2.5 text-left font-medium">Servings</th>
                <th className="px-3 py-2.5 text-left font-medium">
                  Total Calories
                </th>
                <th className="px-3 py-2.5 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr
                  key={item.id}
                  className="border-b last:border-0 hover:bg-muted/30"
                >
                  <td className="px-3 py-2.5 capitalize">{item.dish_name}</td>
                  <td className="px-3 py-2.5">{item.servings}</td>
                  <td className="px-3 py-2.5 font-medium">
                    {item.total_calories}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">
                    {new Date(item.searchedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
