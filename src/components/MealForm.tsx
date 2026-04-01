'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  calorieLookupSchema,
  type CalorieLookupInput,
} from '@/lib/validations';
import { useState } from 'react';

type MealFormProps = {
  onSubmit: (data: CalorieLookupInput) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
  retryAfter?: number;
};

export function MealForm({
  onSubmit,
  isLoading = false,
  error,
  retryAfter,
}: MealFormProps) {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (retryAfter !== undefined && retryAfter > 0) {
      setCountdown(retryAfter);
      const interval = setInterval(() => {
        setCountdown((c) => {
          if (c === null || c <= 1) return 0;
          return c - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCountdown(null);
    }
  }, [retryAfter]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CalorieLookupInput>({
    resolver: zodResolver(calorieLookupSchema),
    defaultValues: { dish_name: '', servings: 1 },
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Calorie Lookup</CardTitle>
        <CardDescription>
          Search for calorie and macronutrient data for any dish
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dish_name">Dish Name</Label>
            <input
              id="dish_name"
              {...register('dish_name')}
              placeholder="e.g. grilled salmon, macaroni and cheese"
              disabled={isLoading || (countdown !== null && countdown > 0)}
              className={cn(
                'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm',
              )}
            />
            {errors.dish_name && (
              <p className="text-sm text-destructive">
                {errors.dish_name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="servings">Servings</Label>
            <input
              id="servings"
              type="number"
              inputMode="decimal"
              step="0.1"
              min="0.1"
              {...register('servings', {
                setValueAs: (v) =>
                  v === '' || v === null ? undefined : Number(v),
              })}
              disabled={isLoading || (countdown !== null && countdown > 0)}
              className={cn(
                'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 md:text-sm',
              )}
            />
            {errors.servings && (
              <p className="text-sm text-destructive">
                {errors.servings.message}
              </p>
            )}
          </div>

          {error && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
              {countdown !== null && countdown > 0 && (
                <p className="mt-2 font-medium">
                  Retry in {countdown} seconds...
                </p>
              )}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || (countdown !== null && countdown > 0)}
          >
            {isLoading ? 'Searching...' : 'Get Calories'}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
