# Veillance

Site vitrine de Veillance : détection de chute non intrusive (radar + IA) pour EHPAD, maisons de
retraite et résidences services.

Stack : React 19, TanStack Start/Router (SSR), Tailwind CSS 4, shadcn/ui.

## Développement

Ce projet utilise [Bun](https://bun.sh) comme gestionnaire de paquets.

```sh
bun install
bun run dev
```

Autres commandes utiles :

```sh
bun run build     # build de production
bun run preview   # prévisualiser le build de production
bun run lint      # linter
bun run format    # formatage (prettier)
```

## Envoi des formulaires (Resend)

Les formulaires de contact et de demande de démo (page `/contact`) envoient un e-mail via
[Resend](https://resend.com). Il faut configurer la variable d'environnement `RESEND_API_KEY` :

- En local : copiez `.dev.vars.example` en `.dev.vars` (déjà ignoré par git) et renseignez votre
  clé API Resend.
- En production : ajoutez `RESEND_API_KEY` dans les variables d'environnement / secrets de
  l'hébergeur.

Tant qu'aucun domaine d'envoi n'est vérifié sur Resend, les e-mails ne peuvent être délivrés qu'à
l'adresse ayant créé le compte Resend (voir `src/lib/contact.functions.ts`).

## Structure

```text
src/
├── routes/       # pages (file-based routing TanStack Router)
├── components/   # composants partagés + shadcn/ui (components/ui)
├── lib/          # utilitaires et server functions
└── assets/       # images
```
