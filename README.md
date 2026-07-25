# Atrium — Auth Starter (React + TypeScript + Tailwind + Supabase)

A production-ready authentication flow: login, signup, forgot/reset password,
Google OAuth, email verification, logout, and a protected dashboard — backed
entirely by real Supabase Auth (no mock/dummy data).

## Features

- Email + password sign up and sign in
- Google OAuth sign-in
- Email verification (Supabase "Confirm email") with resend
- Forgot password → email link → reset password flow
- Logout
- Protected `/dashboard` route (redirects to `/login` if unauthenticated)
- User details stored in a `profiles` table via a database trigger
- Client-side validation (email format, password strength, matching confirmation)
- Friendly, mapped error messages from Supabase Auth errors
- Responsive, accessible, keyboard-focusable UI

## 1. Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** → **New query**, paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates:
   - a `profiles` table (id, full_name, email, avatar_url, timestamps)
   - Row Level Security policies so users can only read/update their own row
   - a trigger that auto-creates a profile row whenever someone signs up
3. In **Authentication → Providers → Email**, make sure **Confirm email** is
   enabled (it is by default) so new users must verify their address.
4. (Optional, for Google login) In **Authentication → Providers → Google**:
   - Enable the provider.
   - Create OAuth credentials in the Google Cloud Console and add the
     Supabase callback URL shown on that page
     (`https://<your-project-ref>.supabase.co/auth/v1/callback`) as an
     authorized redirect URI.
   - Paste the Client ID and Secret into Supabase.
5. In **Authentication → URL Configuration**, set:
   - **Site URL**: `http://localhost:5173` for local dev (change to your
     production domain when you deploy).
   - **Redirect URLs**: add `http://localhost:5173/*` and your production
     domain's equivalent — this is required for email confirmation links,
     password reset links, and Google OAuth redirects to work.

## 2. Configure the app

```bash
cp .env.example .env
```

Fill in `.env` with your project's values, found in **Project Settings → API**:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## 3. Install and run

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## 4. Try the flows

- **Sign up** at `/signup` → check the inbox of the email you used for a
  confirmation link → click it → you're redirected to `/login` → sign in.
- **Forgot password** at `/forgot-password` → check the inbox → the link
  opens `/reset-password` in the app, where you set a new password.
- **Google login** — click "Continue with Google" on either the login or
  signup page (requires the Google provider to be configured per step 1).
- **Dashboard** at `/dashboard` is protected; visiting it while signed out
  redirects to `/login` and returns you to `/dashboard` after signing in.
- **Sign out** from the button in the dashboard header.

## Project structure

```
src/
  lib/
    supabase.ts        # Supabase client
    validation.ts       # email/password validation + friendly error mapping
  context/
    AuthContext.tsx     # all auth calls (signUp, signIn, signOut, etc.)
  components/
    AuthLayout.tsx       # shared split-screen layout for auth pages
    ProtectedRoute.tsx    # route guard for the dashboard
    PasswordField.tsx, GoogleButton.tsx, Alert.tsx, Spinner.tsx
  pages/
    Login.tsx, Signup.tsx, ForgotPassword.tsx, ResetPassword.tsx,
    VerifyEmail.tsx, Dashboard.tsx
supabase/
  schema.sql            # run this in the Supabase SQL editor
```

## Notes on production readiness

- Passwords are validated client-side (8+ chars, upper/lower/number) and
  ultimately enforced by Supabase Auth server-side — client checks are a UX
  convenience, not the source of truth.
- The `profiles` table uses Row Level Security so users can only ever read or
  update their own row; inserts happen only via the `on_auth_user_created`
  trigger running as `security definer`.
- Sessions persist and auto-refresh via `@supabase/supabase-js`'s built-in
  storage handling — no custom token logic needed.
- Before going live, update **Site URL** and **Redirect URLs** in Supabase to
  your production domain, and restrict the Google OAuth redirect URIs
  accordingly.
