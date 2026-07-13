import { createClient } from "@supabase/supabase-js";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");
const supabase = createClient(url, key, { auth: { persistSession: false } });
const root = path.join(process.cwd(), "public", "photos");

async function main() {
  const manifest = JSON.parse(await readFile(path.join(root, "manifest.json"), "utf8"));
  for (const photo of manifest) {
    const relative = photo.src.replace("/photos/", "");
    const body = await readFile(path.join(root, relative));
    const { error } = await supabase.storage.from("photos").upload(relative, body, { upsert: true });
    if (error) throw error;
    const { error: rowError } = await supabase.from("photos").upsert({
      id: photo.id, theme_slug: photo.theme, storage_path: relative,
      alt_text: photo.alt, position: photo.position, is_public: true,
    });
    if (rowError) throw rowError;
    console.log(`uploaded ${relative}`);
  }
}

main().catch((error) => { console.error(error); process.exit(1); });
