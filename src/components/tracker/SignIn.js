"use client";

import { useState } from "react";
import { field, primaryButton } from "./styles";

export default function SignIn({ supabase }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const signIn = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const { error: failed } = await supabase.auth.signInWithPassword({
      email: form.get("email"),
      password: form.get("password"),
    });
    // On success this form is replaced by the dashboard.
    if (!failed) return;
    setBusy(false);
    setError(failed.code === "invalid_credentials" ? "That email and password don't match." : failed.message);
  };

  return (
    <form onSubmit={signIn} className="mx-auto flex max-w-sm flex-col gap-4 pt-12 sm:pt-20">
      <div>
        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-ink">Application tracker</h1>
        <p className="mt-2 text-[15px] text-ink-secondary">This page is private. Sign in to continue.</p>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Email
        <input name="email" type="email" autoComplete="username" required className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      {error && <p role="alert" className="text-sm text-[#b3261e]">{error}</p>}
      <button type="submit" disabled={busy} className={primaryButton}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
