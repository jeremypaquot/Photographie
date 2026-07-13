import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { getPhotos } from "@/lib/photos";
import { themeBySlug, themes } from "@/lib/themes";

export function generateStaticParams() { return themes.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const theme = themeBySlug((await params).slug); return theme ? { title: theme.title, description: `${theme.title} — galerie photographique de Jérémy Paquot.` } : {}; }
export default async function ThemePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const theme = themeBySlug(slug); if (!theme) notFound(); const photos = await getPhotos(slug);
  return <div className="page-shell py-14 md:py-24"><header className="mb-14 md:mb-20"><p className="eyebrow text-black/45">Collection</p><h1 className="mt-3 font-serif text-[clamp(4rem,10vw,9rem)] leading-none tracking-tight">{theme.title}</h1><p className="mt-5 text-sm text-black/55">{theme.intro}</p></header><Gallery photos={photos} /></div>;
}
