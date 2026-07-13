import fs from "node:fs/promises";
import path from "node:path";

export type Photo = { id: string; theme: string; src: string; source?: string; alt: string; position: number; width?: number; height?: number };

export async function getPhotos(theme?: string): Promise<Photo[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), "public", "photos", "manifest.json"), "utf8");
    const manifest = JSON.parse(raw) as Photo[];
    const local = manifest.map((photo) => ({ ...photo, src: photo.source || photo.src }));
    return theme ? local.filter((photo) => photo.theme === theme) : local;
  } catch { return []; }
}
