"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const { token, user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 min-w-0 items-center justify-between gap-2 px-4">
        <Link
          href="/"
          className="min-w-0 max-w-[10.5rem] truncate font-semibold sm:max-w-none"
        >
          Meal Calorie Count
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {token ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Link href="/calories">
                <Button variant="ghost" size="sm">
                  Calories
                </Button>
              </Link>
              {user && (
                <span className="hidden max-w-[10rem] truncate text-sm text-muted-foreground sm:inline">
                  {user.first_name}
                </span>
              )}
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
