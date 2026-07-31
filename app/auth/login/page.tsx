"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/components/i18n/LanguageProvider";

function LoginForm() {
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/dashboard";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push(redirect);
      router.refresh();
    }
  }

  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="w-full max-w-[400px] px-6">
        <h1 className="mb-2 text-center font-display text-3xl">{fr ? "Se connecter" : "Sign in"}</h1>
        <p className="mb-8 text-center text-sm text-text-secondary">
          {fr ? "Connectez-vous pour suivre votre progression et enregistrer des articles." : "Sign in to track your progress and bookmark papers."}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text outline-none focus:border-accent"
              placeholder="you@university.edu"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              {fr ? "Mot de passe" : "Password"}
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text outline-none focus:border-accent"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center">
            {loading ? fr ? "Connexion…" : "Signing in…" : fr ? "Se connecter" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          {fr ? "Vous n’avez pas de compte ?" : "Don't have an account?"}{" "}
          <Link href="/auth/signup" className="font-medium text-accent">
            {fr ? "Créer un compte" : "Sign up"}
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function LoginPage() {
  const { locale } = useLanguage();
  return (
    <Suspense
      fallback={
        <section className="flex min-h-[70vh] items-center justify-center py-20">
          <div className="text-sm text-text-secondary">{locale === "fr" ? "Préparation de la connexion…" : "Preparing sign in…"}</div>
        </section>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
