"use client";
import { useState } from "react";
export function ContactForm() {
  const [state, setState] = useState<"idle"|"loading"|"success"|"error">("idle"); const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setState("loading"); const form = new FormData(event.currentTarget); const payload = Object.fromEntries(form); try { const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) }); const data = await res.json(); if (!res.ok) throw new Error(data.error); setState("success"); setMessage("Votre message a bien été envoyé. Merci."); event.currentTarget.reset(); } catch (e) { setState("error"); setMessage(e instanceof Error ? e.message : "Une erreur est survenue."); } }
  return <form onSubmit={submit} className="grid gap-7" aria-describedby="contact-status">
    <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label className="grid gap-2 text-xs uppercase tracking-widest">Nom<input required name="name" minLength={2} maxLength={80} autoComplete="name" className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">E-mail<input required type="email" name="email" maxLength={160} autoComplete="email" className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">Objet<input required name="subject" minLength={3} maxLength={120} className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">Message<textarea required name="message" minLength={20} maxLength={5000} rows={7} className="resize-y border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <button disabled={state === "loading"} className="justify-self-start bg-ink px-8 py-4 text-xs uppercase tracking-[.18em] text-white disabled:opacity-50">{state === "loading" ? "Envoi…" : "Envoyer"}</button>
    <p id="contact-status" role="status" className={state === "error" ? "text-sm text-red-700" : "text-sm text-black/60"}>{message}</p>
  </form>;
}
