# Setup guide

You need: Node.js 20+, a free Supabase account, and a Gemini API key.

## 1. Create your Supabase project
1. Go to https://supabase.com/dashboard and create a new project. Save the database password.
2. Copy the Project URL, the publishable (anon) key and the project ref (the part before `.supabase.co`).

## 2. Add your keys to the app
Copy `.env.example` to `.env` and fill it in:

    VITE_SUPABASE_URL=https://YOUR_REF.supabase.co
    VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
    VITE_SUPABASE_PROJECT_ID=YOUR_REF

Add `GEMINI_API_KEY=your_gemini_key` too (no `VITE_` prefix, so it stays out of the browser). Never put the service_role/secret key in this file.

## 3. Create the database, add Gemini, deploy
Get a key at https://aistudio.google.com/apikey, then run inside the project folder:

    npm install
    npx supabase login
    npx supabase link --project-ref YOUR_REF
    npx supabase db push
    npx supabase secrets set --env-file .env
    npx supabase functions deploy meal-image generate-meals swap-meal estimate-prices translate-ui

## 4. Set up sign-in
In Supabase, open Authentication > URL Configuration:
- Site URL: `http://localhost:8080` (change to your live domain later)
- Redirect URLs: `http://localhost:8080/**` and `https://yourdomain.com/**`

### Google sign-in
1. At https://console.cloud.google.com create a project and open **Google Auth Platform**.
2. **Branding**: app name and support email. **Audience**: External.
3. **Clients > Create client > Web application**.
   - Authorised JavaScript origins: `http://localhost:8080` and your live domain
   - Authorised redirect URI: `https://YOUR_REF.supabase.co/auth/v1/callback`
4. In Supabase, **Authentication > Sign In / Providers > Google**: enable it, paste the Client ID and Client Secret, save.
5. Back in Google, **Audience > Publish app**. While in Testing, only listed test users can sign in.

Common errors:
- `redirect_uri_mismatch`: the redirect URI in step 3 is not exactly right.
- `provider is not enabled`: step 4 was not saved.
- Lands on the wrong site after Google: add that address to Supabase Redirect URLs.
- `disallowed_useragent`: Google blocks in-app browsers (e.g. Instagram). Open in Chrome or Safari.

## 5. Run it

    npm run dev

Open http://localhost:8080, sign up and generate a plan.

## 6. Put it online (Vercel or Netlify)
1. Push the folder to GitHub (`.env` is ignored).
2. Import the repo. Build command `npm run build`, output folder `dist`.
3. Add the three `VITE_` variables in the host's settings.
4. Refreshing `/auth` already works: `vercel.json` and `public/_redirects` are included.
5. Add your live domain to the Supabase URLs in step 4.

## Problems
Check Supabase > Edge Functions > (function) > Logs.
- 401: sign out and in again.
- "GEMINI_API_KEY is not configured": repeat the `secrets set` command.
- 429: Gemini rate limit or quota reached.
