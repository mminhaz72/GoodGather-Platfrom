import { createAuthClient } from "better-auth/react";

const fallbackURL =
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
  "https://good-gather-platform.vercel.app";

export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : fallbackURL,
});