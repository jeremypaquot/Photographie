import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";

export function SiteFooter() {
  const youtube = process.env.NEXT_PUBLIC_YOUTUBE_URL;
  return <footer className="border-t border-black/10 bg-paper py-12">
    <div className="page-shell grid gap-8 md:grid-cols-3 md:items-end">
      <div><p className="font-serif text-2xl">Jérémy Paquot</p><p className="mt-1 text-sm text-black/55">Photographe en Bourgogne</p></div>
      <div className="flex gap-5 md:justify-center">
        <a href="https://instagram.com/_jeremypqt" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>
        {youtube && <a href={youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={21} /></a>}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-black/55 md:justify-end"><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link><Link href="/admin">Administration</Link></div>
    </div>
  </footer>;
}
