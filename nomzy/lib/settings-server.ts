import { supabaseServer } from "@/lib/supabase/server";
import { defaults, merge, type Settings } from "@/lib/settings";
export async function getSettings(): Promise<Settings> {
  try { const { data } = await supabaseServer().from("site_settings").select("settings").eq("id", 1).single(); return merge(data?.settings); } catch { return defaults; } }
