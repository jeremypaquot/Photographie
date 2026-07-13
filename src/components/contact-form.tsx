"use client";
import { useState } from "react";
export function ContactForm() {
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); const form = new FormData(event.currentTarget); const subject = encodeURIComponent(String(form.get("subject"))); const body = encodeURIComponent(`Nom : ${form.get("name")}\nE-mail : ${form.get("email")}\n\n${form.get("message")}`); window.location.href = `mailto:jeremypaquotdesign@gmail.com?subject=${subject}&body=${body}`; setMessage("Votre application de messagerie va s’ouvrir."); }
  return <form onSubmit={submit} className="grid gap-7" aria-describedby="contact-status">
    <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label className="grid gap-2 text-xs uppercase tracking-widest">Nom<input required name="name" minLength={2} maxLength={80} autoComplete="name" className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">E-mail<input required type="email" name="email" maxLength={160} autoComplete="email" className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">Objet<input required name="subject" minLength={3} maxLength={120} className="border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <label className="grid gap-2 text-xs uppercase tracking-widest">Message<textarea required name="message" minLength={20} maxLength={5000} rows={7} className="resize-y border-b border-black/30 bg-transparent py-3 text-base normal-case tracking-normal focus:border-black" /></label>
    <button className="justify-self-start bg-ink px-8 py-4 text-xs uppercase tracking-[.18em] text-white">Envoyer</button>
    <p id="contact-status" role="status" className="text-sm text-black/60">{message}</p>
  </form>;
}
