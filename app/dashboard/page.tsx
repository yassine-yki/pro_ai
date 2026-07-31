import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getUserProgress, getPaperBookmarks, getResourceBookmarks } from "@/lib/db";
import { getAllTracks, getPaper, getAllResources } from "@/lib/data";
import { ProgressBar } from "@/components/tracks/ProgressBar";
import { LogoutButton } from "./LogoutButton";
import type {
  PaperBookmark,
  ResourceBookmark,
  UserProgress,
} from "@/lib/types";
import { getServerLocale } from "@/lib/i18n/server";

export const metadata = { title: "Dashboard — AI Atlas" };

export default async function DashboardPage() {
  const locale = getServerLocale();
  const fr = locale === "fr";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?redirect=/dashboard");
  }

  // Fetch user data
  let progress: UserProgress[] = [];
  let paperBookmarks: PaperBookmark[] = [];
  let resourceBookmarks: ResourceBookmark[] = [];
  try {
    [progress, paperBookmarks, resourceBookmarks] = await Promise.all([
      getUserProgress(supabase, user.id),
      getPaperBookmarks(supabase, user.id),
      getResourceBookmarks(supabase, user.id),
    ]);
  } catch {
    // Tables may not exist yet — show empty state
    // Keep the dashboard useful while a new Supabase project is being set up.
  }

  const tracks = getAllTracks(locale);
  const allResources = getAllResources();
  const bookmarkedResources = resourceBookmarks
    .map((bookmark) =>
      allResources.find((resource) => resource.id === bookmark.resource_id)
    )
    .filter((resource) => resource !== undefined);

  // Calculate progress per track
  const trackProgress = tracks.map((track) => {
    const completed = progress.filter(
      (p) => p.track === track.slug && p.status === "complete"
    ).length;
    return { track, completed };
  });

  // Find last accessed module
  const lastAccessed = progress
    .filter((p) => p.status === "in_progress")
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0];

  // Resolve bookmarked papers
  const bookmarkedPapers = paperBookmarks
    .map((b) => getPaper(b.paper_slug, locale))
    .filter(Boolean);

  // Recent activity (last 10 items)
  const recentActivity = progress
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 10);

  return (
    <section className="py-20">
      <div className="container-wide">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="mb-1 font-display text-[36px]">{fr ? "Tableau de bord" : "Dashboard"}</h1>
            <p className="text-sm text-text-secondary">{user.email}</p>
          </div>
          <LogoutButton />
        </div>

        {/* Progress overview */}
        <div className="mb-10">
          <h2 className="mb-4 text-lg font-semibold">{fr ? "Progression" : "Progress"}</h2>
          <div className="flex flex-col gap-4">
            {trackProgress.map(({ track, completed }) => (
              <ProgressBar
                key={track.slug}
                completed={completed}
                total={track.modules.length}
                color={track.color}
                label={fr ? `Parcours ${track.name.toLowerCase()}` : `${track.name} Track`}
              />
            ))}
          </div>
        </div>

        {/* Continue where you left off */}
        {lastAccessed && (
          <div className="mb-10">
            <h2 className="mb-4 text-lg font-semibold">{fr ? "Reprendre votre apprentissage" : "Continue where you left off"}</h2>
            <Link
              href={`/tracks/${lastAccessed.track}/${lastAccessed.module_id}`}
              className="card block no-underline"
              style={{
                borderLeft: `4px solid ${
                  tracks.find((t) => t.slug === lastAccessed.track)?.color || "var(--accent)"
                }`,
              }}
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                {lastAccessed.track} · {lastAccessed.module_id}
              </div>
              <div className="mt-1 text-base font-semibold text-text">
                {fr ? "Reprendre le module" : "Continue module"} →
              </div>
            </Link>
          </div>
        )}

        <div className="grid gap-10 md:grid-cols-2">
          {/* Bookmarked papers */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">
              {fr ? "Articles enregistrés" : "Bookmarked Papers"} ({bookmarkedPapers.length})
            </h2>
            {bookmarkedPapers.length === 0 ? (
              <p className="text-sm text-text-secondary">
                {fr ? "Aucun article enregistré. Parcourez la" : "No bookmarked papers yet. Browse the"}{" "}
                <Link href="/library" className="text-accent">
                  {fr ? "bibliothèque d’articles" : "paper library"}
                </Link>{" "}
                {fr ? "pour constituer votre sélection." : "to save some."}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {bookmarkedPapers.map((p) =>
                  p ? (
                    <Link
                      key={p.slug}
                      href={`/library/${p.slug}`}
                      className="card block p-3 no-underline"
                    >
                      <div className="text-sm font-semibold text-text">{p.title}</div>
                      <div className="mt-0.5 text-xs text-text-secondary">
                        {p.authors} · {p.year}
                      </div>
                    </Link>
                  ) : null
                )}
              </div>
            )}
          </div>

          {/* Recent activity */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">{fr ? "Activité récente" : "Recent Activity"}</h2>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-text-secondary">
                {fr ? "Aucune activité pour le moment. Commencez un" : "No activity yet. Start a"}{" "}
                <Link href="/tracks" className="text-accent">
                  {fr ? "parcours d’apprentissage" : "learning track"}
                </Link>{" "}
                {fr ? "pour débuter." : "to begin."}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {recentActivity.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border-b border-border py-2">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        item.status === "complete" ? "bg-intermediate" : "bg-advanced"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="text-sm text-text">
                        {item.track} · {item.module_id}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {item.status === "complete" ? fr ? "Terminé" : "Completed" : fr ? "En cours" : "In progress"} ·{" "}
                        {new Date(item.updated_at).toLocaleDateString(fr ? "fr-FR" : "en-US")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked resources */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">
              {fr ? "Ressources enregistrées" : "Saved Resources"} ({bookmarkedResources.length})
            </h2>
            {bookmarkedResources.length === 0 ? (
              <p className="text-sm text-text-secondary">
                {fr ? "Aucune ressource enregistrée. Explorez les" : "Nothing saved yet. Explore the"}{" "}
                <Link href="/resources" className="text-accent">
                  {fr ? "ressources" : "resource shelf"}
                </Link>{" "}
                {fr ? "lorsque vous recherchez un cours, un outil ou une explication plus approfondie." : "when you need a course, tool, or deeper explanation."}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {bookmarkedResources.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card block p-3 no-underline"
                  >
                    <div className="text-sm font-semibold text-text">
                      {resource.name}
                    </div>
                    <div className="mt-0.5 text-xs text-text-secondary">
                      {resource.type} · {resource.level}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
