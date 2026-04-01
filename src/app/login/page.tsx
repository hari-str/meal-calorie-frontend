'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthForm } from '@/components/AuthForm';
import { useAuthStore } from '@/stores/authStore';
import { login } from '@/lib/api';
import type { LoginType, RegisterType } from '@/lib/validations';
import type { ApiError } from '@/types';
import { StatusCode } from '@/types/enum';

export default function LoginPage() {
  const router = useRouter();
  const { token, setAuth } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      router.replace('/dashboard');
    }
  }, [token, router]);

  //handle for login function
  const handleLoginSubmit = async (data: LoginType | RegisterType) => {
    setError(null);
    try {
      const res = await login(data as LoginType);
      setAuth(res.token, res.user);
      router.replace('/dashboard?welcome=login');
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.status_code === StatusCode.UNAUTHORIZED) {
        setError('Invalid email or password.');
      } else {
        setError(apiErr.message || 'Login failed. Please try again.');
      }
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center gap-6">
      <AuthForm mode="login" onSubmit={handleLoginSubmit} error={error} />
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← Back to home
      </Link>
    </div>
  );
}
