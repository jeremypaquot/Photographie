"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Photo } from "@/lib/photos";

export function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const move = useCallback((delta: number) => setActive((current) => current === null ? null : (current + delta + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    const listener = (e: KeyboardEvent) => { if (active === null) return; if (e.key === "Escape") setActive(null); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    document.addEventListener("keydown", listener); document.body.style.overflow = active === null ? "" : "hidden";
    return () => { document.removeEventListener("keydown", listener); document.body.style.overflow = ""; };
  }, [active, move]);
  if (!photos.length) return <div className="border border-black/10 px-6 py-20 text-center text-black/50"><p>La collection sera visible après l’importation des photographies.</p></div>;
  return <>
    <div className="editorial-grid" onContextMenu={(e) => e.preventDefault()}>{photos.map((photo, index) => <button key={photo.id} className="relative block w-full overflow-hidden bg-mist" onClick={() => setActive(index)} aria-label={`Ouvrir la photographie ${index + 1} sur ${photos.length}`}>
      <Image src={photo.src} alt={photo.alt} width={photo.width || 1600} height={photo.height || (index % 3 === 0 ? 1200 : 2000)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full transition duration-700 hover:scale-[1.015]" loading={index < 4 ? "eager" : "lazy"} draggable={false} />
    </button>)}</div>
    {active !== null && <div className="fixed inset-0 z-50 flex touch-pan-y items-center justify-center bg-black/95 p-3 text-white" role="dialog" aria-modal="true" aria-label="Visionneuse plein écran" onPointerDown={(e) => { (e.currentTarget as HTMLElement).dataset.x = String(e.clientX); }} onPointerUp={(e) => { const dx = e.clientX - Number((e.currentTarget as HTMLElement).dataset.x); if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1); }}>
      <button onClick={() => setActive(null)} className="absolute right-4 top-4 z-10 rounded-full bg-black/30 p-3" aria-label="Fermer"><X /></button>
      <button onClick={() => move(-1)} className="absolute left-2 z-10 rounded-full bg-black/30 p-3 md:left-6" aria-label="Photo précédente"><ChevronLeft /></button>
      <Image src={photos[active].src} alt={photos[active].alt} fill sizes="100vw" className="object-contain p-3 md:p-10" priority draggable={false} />
      <button onClick={() => move(1)} className="absolute right-2 z-10 rounded-full bg-black/30 p-3 md:right-6" aria-label="Photo suivante"><ChevronRight /></button>
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[.15em] text-white/60">© Jérémy Paquot — Tous droits réservés</p>
    </div>}
  </>;
}
