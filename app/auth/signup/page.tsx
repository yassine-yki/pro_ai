"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function SignupPage() {
  const { locale } = useLanguage();
  const fr = locale === "fr";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  }

  if (success) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center py-20">
        <div className="w-full max-w-[400px] px-6 text-center">
          <div className="mb-4 text-4xl">📬</div>
          <h1 className="mb-2 font-display text-3xl">{fr ? "Consultez votre messagerie" : "Check your email"}</h1>
          <p className="text-sm leading-relaxed text-text-secondary">
            {fr ? "Un lien de confirmation a été envoyé à" : "We sent a confirmation link to"} <strong className="text-text">{email}</strong>.
            {fr ? " Ouvrez ce lien pour activer votre compte et commencer à suivre votre progression." : " Click the link to activate your account and start tracking your progress."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="w-full max-w-[400px] px-6">
        <h1 className="mb-2 text-center font-display text-3xl">{fr ? "Créer un compte" : "Create account"}</h1>
        <p className="mb-8 text-center text-sm text-text-secondary">
          {fr ? "Gratuit. Suivez votre progression, enregistrez des articles et reprenez là où vous vous êtes arrêté." : "Free. Track your progress, bookmark papers, and pick up where you left off."}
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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text outline-none focus:border-accent"
              placeholder={fr ? "Au moins 6 caractères" : "At least 6 characters"}
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center">
            {loading ? fr ? "Création du compte…" : "Creating account…" : fr ? "Créer un compte" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          {fr ? "Vous avez déjà un compte ?" : "Already have an account?"}{" "}
          <Link href="/auth/login" className="font-medium text-accent">
            {fr ? "Se connecter" : "Sign in"}
          </Link>
        </p>
      </div>
    </section>
  );
}
