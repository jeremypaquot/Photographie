export type Theme = { slug: string; title: string; intro: string; cover?: string; order: number };

export const themes: Theme[] = [
  { slug: "la-faune", title: "La Faune", intro: "Rencontres furtives et présences sauvages.", order: 0 },
  { slug: "la-flore", title: "La Flore", intro: "Textures, lumière et délicatesse du vivant.", order: 1 },
  { slug: "noir-blanc", title: "Noir & Blanc", intro: "La lumière ramenée à l’essentiel.", order: 2 },
  { slug: "photo-de-rue", title: "Photo de rue", intro: "Fragments urbains et gestes spontanés.", order: 3 },
  { slug: "paysages-ambiances", title: "Paysages & Ambiances", intro: "Silences, horizons et atmosphères.", order: 4 },
];

export function themeBySlug(slug: string) { return themes.find((theme) => theme.slug === slug); }
