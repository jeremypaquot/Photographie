"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Theme } from "@/lib/themes";
import type { Photo } from "@/lib/photos";

export function ThemePanels({ themes, photos }: { themes: Theme[]; photos: Photo[] }) {
  const ref = useRef<HTMLDivElement>(null); const dragging = useRef(false); const lastX = useRef(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const wheel = (event: WheelEvent) => { if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) { event.preventDefault(); el.scrollBy({ left: event.deltaY, behavior: "smooth" }); } };
    el.addEventListener("wheel", wheel, { passive: false }); return () => el.removeEventListener("wheel", wheel);
  }, []);
  const key = (event: React.KeyboardEvent) => { if (["ArrowRight", "PageDown"].includes(event.key)) ref.current?.scrollBy({ left: innerWidth * .72, behavior: "smooth" }); if (["ArrowLeft", "PageUp"].includes(event.key)) ref.current?.scrollBy({ left: -innerWidth * .72, behavior: "smooth" }); };
  return <section aria-label="Collections photographiques" className="overflow-hidden bg-ink py-5 md:py-8">
    <div ref={ref} tabIndex={0} onKeyDown={key} onPointerDown={(e) => { dragging.current = true; lastX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (dragging.current && ref.current) { ref.current.scrollLeft -= e.clientX - lastX.current; lastX.current = e.clientX; } }} onPointerUp={() => dragging.current = false} className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-[5vw] [scrollbar-width:none] md:gap-5 md:px-[6vw] [&::-webkit-scrollbar]:hidden">
      {themes.map((theme, index) => {
        const candidates = photos.filter((p) => p.theme === theme.slug); const cover = candidates[0]?.src || `/covers/${theme.slug}.jpg`;
        return <article key={theme.slug} className="group relative h-[calc(100svh-var(--header)-2.5rem)] w-[88vw] shrink-0 snap-start overflow-hidden bg-neutral-800 md:h-[calc(100svh-var(--header)-4rem)] md:w-[86vw]">
          <Image src={cover} alt={`Collection ${theme.title}`} fill priority={index < 2} sizes="90vw" className="object-cover transition duration-1000 ease-out group-hover:scale-[1.025]" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-14 lg:p-20">
            <p className="eyebrow mb-4 text-white/70">Collection {String(index + 1).padStart(2, "0")}</p>
            <h2 className="balance max-w-5xl font-serif text-[clamp(3.5rem,9vw,9rem)] leading-[.78] tracking-[-.045em]">{theme.title}</h2>
            <Link href={`/galeries/${theme.slug}`} className="mt-8 inline-flex items-center gap-3 border-b border-white/70 pb-2 text-xs font-semibold uppercase tracking-[.2em]">Découvrir <ArrowRight size={15} /></Link>
          </div>
        </article>;
      })}
      <div aria-hidden className="w-[2vw] shrink-0" />
    </div>
  </section>;
}
