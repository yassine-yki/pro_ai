import type { SupabaseClient } from "@supabase/supabase-js";
import type { TrackSlug, UserProgress } from "@/lib/types";

// ── Progress ──────────────────────────────────────────

export async function getUserProgress(
  supabase: SupabaseClient,
  userId: string
): Promise<UserProgress[]> {
  const { data, error } = await supabase
    .from("user_progress")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getTrackProgress(
  supabase: SupabaseClient,
  userId: string,
  track: TrackSlug
): Promise<UserProgress[]> {
  const { data, error } = await supabase
    .from("user_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("track", track);

  if (error) throw error;
  return data ?? [];
}

export async function markModuleComplete(
  supabase: SupabaseClient,
  userId: string,
  track: TrackSlug,
  moduleId: string
) {
  const { data, error } = await supabase
    .from("user_progress")
    .upsert(
      {
        user_id: userId,
        track,
        module_id: moduleId,
        status: "complete",
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,track,module_id" }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function markModuleInProgress(
  supabase: SupabaseClient,
  userId: string,
  track: TrackSlug,
  moduleId: string
) {
  const { data, error } = await supabase
    .from("user_progress")
    .upsert(
      {
        user_id: userId,
        track,
        module_id: moduleId,
        status: "in_progress",
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,track,module_id" }
    )
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ── Paper bookmarks ───────────────────────────────────

export async function getPaperBookmarks(
  supabase: SupabaseClient,
  userId: string
) {
  const { data, error } = await supabase
    .from("paper_bookmarks")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function togglePaperBookmark(
  supabase: SupabaseClient,
  userId: string,
  paperSlug: string
) {
  // Check if bookmark exists
  const { data: existing } = await supabase
    .from("paper_bookmarks")
    .select("id")
    .eq("user_id", userId)
    .eq("paper_slug", paperSlug)
    .single();

  if (existing) {
    await supabase.from("paper_bookmarks").delete().eq("id", existing.id);
    return false; // removed
  } else {
    await supabase
      .from("paper_bookmarks")
      .insert({ user_id: userId, paper_slug: paperSlug });
    return true; // added
  }
}

// ── Resource bookmarks ────────────────────────────────

export async function getResourceBookmarks(
  supabase: SupabaseClient,
  userId: string
) {
  const { data, error } = await supabase
    .from("resource_bookmarks")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function toggleResourceBookmark(
  supabase: SupabaseClient,
  userId: string,
  resourceId: string
) {
  const { data: existing } = await supabase
    .from("resource_bookmarks")
    .select("id")
    .eq("user_id", userId)
    .eq("resource_id", resourceId)
    .single();

  if (existing) {
    await supabase.from("resource_bookmarks").delete().eq("id", existing.id);
    return false;
  } else {
    await supabase
      .from("resource_bookmarks")
      .insert({ user_id: userId, resource_id: resourceId });
    return true;
  }
}
