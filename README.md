# Meal Calorie Count Generator — Frontend

A Next.js 14+ frontend for the XcelPros Meal Calorie Count Generator. Users can register, log in, and look up calorie and macronutrient data for any dish via the USDA FoodData Central API.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **State:** Zustand (with persist for auth)
- **Forms:** Zod + react-hook-form
- **Language:** TypeScript

## Setup

1. **Clone and install:**

   ```bash
   cd meal-calorie-frontend
   npm install
   ```

2. **Environment:**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Default API base URL: `https://xpcc.devb.zeak.io`

3. **Run dev server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout (ThemeProvider, Header)
│   ├── page.tsx             # Root redirect (login or dashboard)
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── dashboard/page.tsx   # Protected — meal history
│   └── calories/page.tsx    # Protected — lookup form + results
├── components/
│   ├── AuthForm.tsx
│   ├── MealForm.tsx
│   ├── ResultCard.tsx
│   ├── MealHistoryTable.tsx
│   ├── ThemeToggle.tsx
│   ├── ThemeProvider.tsx
│   ├── Header.tsx
│   └── ui/                  # shadcn/ui components
├── hooks/
│   └── useAuthGuard.ts
├── lib/
│   ├── api.ts
│   ├── validations.ts
│   └── utils.ts
├── stores/
│   ├── authStore.ts
│   └── mealStore.ts
└── types/
    └── index.ts
```

## Routes

| Route       | Purpose              | Auth  |
|------------|----------------------|-------|
| `/`        | Redirect to login/dashboard | No  |
| `/login`   | Login form           | No    |
| `/register`| Registration form    | No    |
| `/dashboard` | Welcome + meal history | Yes |
| `/calories`  | Calorie lookup form + results | Yes |

## Features

- User registration and login
- JWT auth with Zustand persist (localStorage)
- Calorie lookup with dish name and servings
- Result card with calories and macronutrients
- Meal history table (bonus)
- Dark/light theme toggle
- Guarded routes via `useAuthGuard`
- Error handling for 404, 422, 429, 500
- Rate limit countdown on 429

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Set `NEXT_PUBLIC_API_BASE_URL` in your deployment environment.
