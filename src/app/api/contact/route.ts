import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/admin";
import { rateLimit } from "@/lib/security";

const schema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().email().max(160), subject: z.string().trim().min(3).max(120), message: z.string().trim().min(20).max(5000), website: z.string().max(0).optional().default("") });
export async function POST(request: Request) {
  try { const input = schema.parse(await request.json()); if (!(await rateLimit("contact", 3, 30))) return NextResponse.json({ error: "Trop de messages envoyés. Merci de réessayer plus tard." }, { status: 429 });
    const db = createServiceClient(); if (!db) return NextResponse.json({ error: "Le service de contact n’est pas encore configuré." }, { status: 503 });
    const { error } = await db.from("contact_messages").insert({ name: input.name, email: input.email, subject: input.subject, message: input.message }); if (error) throw error;
    if (process.env.RESEND_API_KEY) { const resend = new Resend(process.env.RESEND_API_KEY); await resend.emails.send({ from: process.env.RESEND_FROM_EMAIL || "Jérémy Paquot <onboarding@resend.dev>", to: "jeremypaquotdesign@gmail.com", replyTo: input.email, subject: `[Site] ${input.subject}`, text: `De : ${input.name}\nE-mail : ${input.email}\n\n${input.message}` }); }
    return NextResponse.json({ ok: true });
  } catch (error) { if (error instanceof z.ZodError) return NextResponse.json({ error: "Merci de vérifier tous les champs." }, { status: 400 }); console.error(error); return NextResponse.json({ error: "Le message n’a pas pu être envoyé." }, { status: 500 }); }
}
