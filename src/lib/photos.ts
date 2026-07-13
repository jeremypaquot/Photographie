import fs from "node:fs/promises";
import path from "node:path";
import { createSupabaseServer } from "@/lib/supabase/server";

export type Photo = { id: string; theme: string; src: string; source?: string; alt: string; position: number; width?: number; height?: number };

export async function getPhotos(theme?: string): Promise<Photo[]> {
  const supabase = await createSupabaseServer();
  if (supabase) {
    let query = supabase.from("photos").select("id,theme_slug,storage_path,alt_text,position,width,height,is_cover").eq("is_public", true).order("is_cover", { ascending: false }).order("position");
    if (theme) query = query.eq("theme_slug", theme);
    const { data } = await query;
    if (data?.length) {
      return data.map((row) => ({
        id: row.id, theme: row.theme_slug,
        src: supabase.storage.from("photos").getPublicUrl(row.storage_path).data.publicUrl,
        alt: row.alt_text || "Photographie de Jérémy Paquot", position: row.position,
        width: row.width, height: row.height,
      }));
    }
  }
  try {
    const raw = await fs.readFile(path.join(process.cwd(), "public", "photos", "manifest.json"), "utf8");
    const manifest = JSON.parse(raw) as Photo[];
    const local = manifest.map((photo) => ({ ...photo, src: photo.source || photo.src }));
    return theme ? local.filter((photo) => photo.theme === theme) : local;
  } catch { return []; }
}
