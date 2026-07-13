import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPhotos } from "@/lib/photos";
import { themes } from "@/lib/themes";

export const metadata = { title: "Galeries", description: "Découvrez les collections photographiques de Jérémy Paquot." };
export default async function GalleriesPage() {
  const photos = await getPhotos();
  return <div className="page-shell py-16 md:py-24"><p className="eyebrow text-black/50">Portfolio</p><h1 className="mt-4 font-serif text-6xl md:text-8xl">Les galeries</h1><div className="mt-16 grid gap-10 md:grid-cols-2">
    {themes.map((theme, i) => { const cover = photos.find((p) => p.theme === theme.slug)?.src; return <Link href={`/galeries/${theme.slug}`} key={theme.slug} className={`group ${i === 4 ? "md:col-span-2 md:w-2/3" : ""}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">{cover && <Image src={cover} alt={`Galerie ${theme.title}`} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />}</div>
      <div className="flex items-center justify-between border-b border-black/20 py-5"><h2 className="font-serif text-4xl">{theme.title}</h2><ArrowUpRight /></div>
    </Link>; })}
  </div></div>;
}
