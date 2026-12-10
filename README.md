# Naija Chop

A weekly meal planner for local and continental cuisines. It generates a 7-day plan with recipes, macros, a priced grocery list and swappable meals, in the user's own language. AI features run on the Google Gemini API.

## Stack

- Vite, React, TypeScript, Tailwind CSS, shadcn/ui
- Supabase for auth, the `profiles` table and edge functions
- Google Gemini API (called directly from the edge functions)

## Getting started

```sh
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in your Supabase project values.

## Gemini setup

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Store it as a Supabase secret and deploy the functions:

```sh
supabase secrets set --env-file .env
supabase functions deploy meal-image generate-meals swap-meal estimate-prices translate-ui
```

Optional secrets:

| Secret | Default | Purpose |
| --- | --- | --- |
| `GEMINI_TEXT_MODEL` | `gemini-3.5-flash-lite` | Model for meal plans, prices and translation |
| `GEMINI_IMAGE_MODEL` | `gemini-3.1-flash-image` | Model for meal photos |

All Gemini calls live in `supabase/functions/_shared/gemini.ts`.

## Scripts

- `npm run dev` starts the dev server on port 8080
- `npm run build` creates a production build
- `npm run lint` runs ESLint

## Landing page

Signed-out visitors see a pinned scroll-story landing page (`src/components/landing/`). The plates are photos in `public/plates/` (1100x1100 transparent WebP, cut to a circle so they can rotate and be revealed over each other); the dish list and sample week live in `dishes.ts`. The ingredients that drift past in the background are transparent WebP cut-outs in `public/ingredients/` (listed in `ingredients.ts`; their positions, sizes and speeds are in the `FLOATERS` list in `Landing.tsx`). Sign-in lives at `/auth` (`/auth?mode=signup` opens sign-up).
