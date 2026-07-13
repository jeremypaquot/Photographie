# Jérémy Paquot Photographie

Portfolio statique réalisé avec Next.js, TypeScript et Tailwind CSS. Le manifeste des 114 photographies est inclus et le site est déployé automatiquement avec GitHub Pages.

## Démarrage

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Ouvrir `http://localhost:3000`.

## Publication

Chaque push sur `main` lance les tests, construit le site statique et le publie sur GitHub Pages.

L’URL YouTube n’ayant pas pu être vérifiée, elle est volontairement absente tant que `NEXT_PUBLIC_YOUTUBE_URL` n’est pas renseignée.

## Photographies

- `pnpm photos:download` récupère à nouveau les originaux autorisés et régénère `public/photos/manifest.json`.

## Vérification

```bash
pnpm lint
pnpm test
pnpm build
```
