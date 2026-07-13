import { adminEmail } from "@/lib/env";
import { createSupabaseServer } from "@/lib/supabase/server";
export async function getAdmin() { const supabase = await createSupabaseServer(); if (!supabase) return null; const { data: { user } } = await supabase.auth.getUser(); return user?.email?.toLowerCase() === adminEmail ? user : null; }
