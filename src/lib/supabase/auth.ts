import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  clearSession,
  hasSessionCookie,
  requireAdministrator,
  serverClient,
} from "./server";

const credentials = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(4096),
  remember: z.boolean(),
});
export const checkAdmin = createServerFn({ method: "GET" }).handler(
  async () => {
    setResponseHeader("Cache-Control", "private, no-store");
    if (!hasSessionCookie()) return false;
    try {
      await requireAdministrator();
      return true;
    } catch {
      return false;
    }
  },
);

export const signIn = createServerFn({ method: "POST" })
  .inputValidator(
    (input: z.infer<typeof credentials>) =>
      credentials.safeParse(input).data ?? null,
  )
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    if (!data) return "Enter a valid email address and password.";
    try {
      const { client, commit } = serverClient({ remember: data.remember });
      const result = await client.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (result.error)
        return result.error.status === 429
          ? "Too many attempts. Try again later."
          : result.error.status === 400
            ? "Check your email and password, and confirm your account."
            : "Sign-in is unavailable. Please try again later.";
      try {
        await requireAdministrator(client);
      } catch (error) {
        await client.auth.signOut({ scope: "local" }).catch(() => {});
        return error instanceof Error &&
          error.message === "Administrator access required"
          ? "This account does not have administrator access."
          : "Administrator access could not be verified. Check database setup and try again.";
      }
      commit();
      return null;
    } catch {
      return "Sign-in is unavailable. Check the Supabase configuration and connection.";
    }
  });

export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  try {
    const { client } = serverClient();
    const { error } = await client.auth.signOut({ scope: "local" });
    return !error;
  } catch {
    return false;
  } finally {
    clearSession();
  }
});

// The owner initiates recovery from Supabase Auth. No public email-sending endpoint.
const recoveryInput = credentials.omit({ remember: true }).extend({
  code: z
    .string()
    .trim()
    .regex(/^[0-9]{6,10}$/),
});
export const recoverPassword = createServerFn({ method: "POST" })
  .inputValidator(
    (input: z.infer<typeof recoveryInput>) =>
      recoveryInput.safeParse(input).data ?? null,
  )
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    if (!data) return "Enter your email, the recovery code and a new password.";
    const failed =
      "Recovery failed. Check administrator access and request a fresh code.";
    try {
      const { client } = serverClient({ remember: false });
      const result = await client.auth.verifyOtp({
        type: "recovery",
        email: data.email,
        token: data.code,
      });
      if (result.error || !result.data.session) return failed;
      try {
        await requireAdministrator(client);
        const { error } = await client.auth.updateUser({
          password: data.password,
        });
        if (error)
          return "The password could not be changed. Check the password policy and request a new code.";
        return null;
      } finally {
        await client.auth.signOut({ scope: "local" }).catch(() => {});
      }
    } catch {
      return failed;
    }
  });
