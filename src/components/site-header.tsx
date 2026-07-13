"use client";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [["/galeries", "Galeries"], ["/a-propos", "À propos"], ["/avis", "Avis"], ["/contact", "Contact"]];
export function SiteHeader() {
  const [open, setOpen] = useState(false); const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-black/10 bg-paper/90 backdrop-blur-xl">
    <div className="page-shell flex h-[var(--header)] items-center justify-between">
      <Link href="/" aria-label="Jérémy Paquot Photographie — Accueil" className="relative h-12 w-44">
        <Image src="/brand/logo.webp" alt="Jérémy Paquot Photographie" fill priority sizes="176px" className="object-contain object-left" />
      </Link>
      <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
        {links.map(([href, label]) => <Link key={href} href={href} className={`eyebrow transition-opacity hover:opacity-50 ${pathname === href ? "opacity-50" : ""}`}>{label}</Link>)}
      </nav>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="border-t border-black/10 bg-paper px-4 py-8 md:hidden">{links.map(([href, label]) => <Link key={href} href={href} className="block border-b border-black/10 py-4 font-serif text-3xl">{label}</Link>)}</nav>}
  </header>;
}
