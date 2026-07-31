"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function LogoutButton() {
  const router = useRouter();
  const { locale } = useLanguage();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button onClick={handleLogout} className="btn btn-ghost">
      {locale === "fr" ? "Se déconnecter" : "Sign out"}
    </button>
  );
}
