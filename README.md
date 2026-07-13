# Jérémy Paquot Photographie

Portfolio photographique réalisé avec Next.js (App Router), TypeScript, Tailwind CSS, Supabase et Resend. Le manifeste des 114 photographies du site historique est inclus ; le site utilise leurs sources autorisées jusqu’à leur import dans Supabase.

## Démarrage

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Ouvrir `http://localhost:3000`. Sans variables Supabase, le portfolio reste consultable avec les fichiers locaux ; les fonctions d’écriture et l’administration indiquent qu’une configuration est requise.

## Configuration

1. Créer un projet Supabase et exécuter `supabase/migrations/001_initial.sql` dans le SQL Editor.
2. Dans Authentication, créer l’utilisateur `jeremypaquotdesign@gmail.com` avec un mot de passe fort. Désactiver les inscriptions publiques si elles ne sont pas utiles.
3. Copier les clés du projet dans `.env.local`, puis lancer `pnpm photos:upload` avec la clé service role uniquement en local.
4. Créer une clé Resend, valider le domaine `jeremypaquot.fr` et renseigner les variables Resend.
5. Générer `APP_SALT` avec une valeur aléatoire longue.
6. Importer le dépôt GitHub dans Vercel, ajouter les variables d’environnement et associer `jeremypaquot.fr`. Chaque push sur la branche de production déclenchera ensuite un déploiement automatique.

L’URL YouTube n’ayant pas pu être vérifiée, elle est volontairement absente tant que `NEXT_PUBLIC_YOUTUBE_URL` n’est pas renseignée.

## Photographies

- `pnpm photos:download` récupère à nouveau les originaux autorisés et régénère `public/photos/manifest.json`.
- `pnpm photos:upload` envoie le manifeste et les fichiers vers le bucket Supabase `photos`.

## Vérification

```bash
pnpm lint
pnpm test
pnpm build
```

Ne jamais committer `.env.local` ni la clé `SUPABASE_SERVICE_ROLE_KEY`.
