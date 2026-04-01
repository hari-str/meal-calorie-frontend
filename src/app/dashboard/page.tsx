'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useMealStore } from '@/stores/mealStore';
import { MealHistoryTable } from '@/components/MealHistoryTable';
import { useAuthGuard } from '@/hooks/useAuthGuard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function DashboardPage() {
  useAuthGuard();
  const userData = useAuthStore((state) => state.user);
  const history = useMealStore((state) => state.history);
  const [welcome, setWelcome] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    // Avoid Next.js prerender errors by not using useSearchParams() here.
    const w = new URLSearchParams(window.location.search).get('welcome');
    if (w === 'login' || w === 'register') setWelcome(w);

    if (window.location.search) {
      window.history.replaceState({}, '', '/dashboard');
    }
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome, {userData?.first_name ?? 'User'}!
        </h1>
        <p className="mt-1 text-muted-foreground">
          View your recent calorie lookups and search for more.
        </p>
      </div>

      {welcome && (
        <Alert>
          <AlertTitle>
            {welcome === 'register' ? 'Account created' : 'Signed in'}
          </AlertTitle>
          <AlertDescription>
            {welcome === 'register'
              ? 'Your account is ready. You can start looking up meals now.'
              : 'Welcome back. You’re signed in and ready to search.'}
          </AlertDescription>
        </Alert>
      )}

      <div className="flex gap-4">
        <Link href="/calories">
          <Button>Look Up Calories</Button>
        </Link>
      </div>

      <MealHistoryTable history={history} />
    </div>
  );
}
