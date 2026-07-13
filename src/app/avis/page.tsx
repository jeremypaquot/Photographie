import { Reviews } from "@/components/reviews";
import { createSupabaseServer } from "@/lib/supabase/server";
export const metadata = { title: "Avis", description: "Les avis sur l’univers photographique de Jérémy Paquot." };
export const dynamic = "force-dynamic";
export default async function ReviewsPage() { const supabase = await createSupabaseServer(); const { data } = supabase ? await supabase.from("reviews").select("id,name,rating,comment,created_at").order("created_at", { ascending: false }).limit(100) : { data: [] }; return <div className="page-shell py-16 md:py-24"><header className="mb-16"><p className="eyebrow text-black/45">Vos mots</p><h1 className="mt-4 font-serif text-7xl md:text-9xl">Avis</h1></header><Reviews initial={data || []} /></div>; }
