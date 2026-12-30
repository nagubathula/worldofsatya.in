"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import Dashboard from "./Dashboard";
import SignIn from "./SignIn";

export default function Tracker() {
  const supabase = getSupabase();
  // undefined while checking, null when signed out.
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    if (!supabase) return;
    // Fires once straight away with the saved session, then on every change.
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  if (!supabase) {
    return (
      <p className="mx-auto max-w-md pt-24 text-center text-ink-secondary">
        The tracker isn&apos;t connected. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, then restart the site.
      </p>
    );
  }
  if (session === undefined) return <p role="status" className="pt-24 text-center text-ink-muted">Loading…</p>;
  if (!session) return <SignIn supabase={supabase} />;
  // Keyed by person, so one account's rows never linger for the next.
  return <Dashboard key={session.user.id} supabase={supabase} />;
}
