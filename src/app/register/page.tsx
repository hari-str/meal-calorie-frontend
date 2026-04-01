'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AuthForm } from '@/components/AuthForm';
import { useAuthStore } from '@/stores/authStore';
import { register as registerApi } from '@/lib/api';
import type { RegisterType, LoginType } from '@/lib/validations';
import type { ApiError } from '@/types';
import { StatusCode } from '@/types/enum';

export default function RegisterPage() {
  const router = useRouter();
  const { token, setAuth } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      router.replace('/dashboard');
    }
  }, [token, router]);

  //handle for register funtion
  const handleRegisterSubmit = async (data: RegisterType | LoginType) => {
    setError(null);
    try {
      const response = await registerApi(data as RegisterType);
      setAuth(response.token, response.user);
      router.replace('/dashboard?welcome=register');
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.status_code === StatusCode.CONFLICT) {
        setError('An account with this email already exists.');
      } else if (apiErr.status_code === StatusCode.BADREQUEST) {
        setError(apiErr.message || 'Invalid input. Please check your fields.');
      } else {
        setError(apiErr.message || 'Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center gap-6">
      <AuthForm mode="register" onSubmit={handleRegisterSubmit} error={error} />
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← Back to home
      </Link>
    </div>
  );
}
