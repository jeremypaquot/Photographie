import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/admin";
import { fingerprint } from "@/lib/security";
const schema = z.object({ path: z.string().startsWith("/").max(300) });
export async function POST(request: Request) { try { const text = await request.text(); const { path } = schema.parse(JSON.parse(text)); const db = createServiceClient(); if (db) await db.from("page_views").insert({ path, visitor_hash: await fingerprint() }); } catch { /* Analytics must never affect navigation. */ } return new NextResponse(null, { status: 204 }); }
