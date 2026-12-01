"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { signOut } from "./actions";

export default function AdminGate({ signedIn = false }: { signedIn?: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  async function handleSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url || !key) {
      setMessage("Admin authentication is not configured. Add the Supabase project URL and anon key to the deployment environment.");
      return;
    }
    setBusy(true);
    const supabase = createBrowserClient(url, key);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    window.location.assign("/admin/dashboard");
  }

  if (signedIn) return <form action={signOut}><button type="submit">Sign out</button></form>;

  return <form onSubmit={handleSignIn}>
    <label htmlFor="email">Administrator email</label>
    <input id="email" type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} required />
    <label htmlFor="password">Password</label>
    <input id="password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required />
    <button type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    {message && <p className="notice" role="status">{message}</p>}
  </form>;
}
