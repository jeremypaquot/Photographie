import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createServiceClient } from "@/lib/supabase/admin";

export async function fingerprint() { const h = await headers(); const raw = `${h.get("x-forwarded-for")?.split(",")[0] || "local"}|${h.get("user-agent") || ""}|${process.env.APP_SALT || "development-only"}`; return createHash("sha256").update(raw).digest("hex"); }
export async function rateLimit(scope: string, max: number, minutes: number) {
  const db = createServiceClient(); if (!db) return true; const key = await fingerprint(); const since = new Date(Date.now() - minutes * 60_000).toISOString();
  await db.from("rate_limits").delete().lt("created_at", new Date(Date.now() - 86_400_000).toISOString());
  const { count } = await db.from("rate_limits").select("id", { count: "exact", head: true }).eq("fingerprint", key).eq("scope", scope).gte("created_at", since);
  if ((count || 0) >= max) return false; await db.from("rate_limits").insert({ fingerprint: key, scope }); return true;
}
