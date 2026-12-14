# Modèles d’e-mails Supabase Auth

Ces fichiers sont destinés aux champs **Authentication → Email Templates** du projet de staging `uwoesteqkprwitnhfmes`. Ils couvrent la confirmation d’adresse, l’invitation et la récupération de mot de passe. Ils utilisent les liens sécurisés générés par Supabase; les URLs du bouton ne doivent pas être remplacées par une URL statique.

## URL de staging

- URL du site Auth : `https://locamap-web-staging.vercel.app`
- Récupération web : `https://locamap-web-staging.vercel.app/auth/recovery`
- Récupération admin : `https://locamap-admin-staging.vercel.app/`
- Récupération native staging : `locamap-staging://auth/recovery`

Dans **Authentication → URL Configuration**, définir l’URL du site sur le domaine web et ajouter ces retours aux URL autorisées. Conserver les URLs locales seulement si elles restent utiles au développement.

Le client admin envoie les demandes de récupération vers l’origine de la page chargée. Pour cette raison, `https://locamap-admin-staging.vercel.app/` doit être autorisée avant d’activer `VITE_PASSWORD_RECOVERY_ENABLED` ou d’envoyer un lien à l’administrateur.

## Modèles

- `confirmation.html` — confirmer une nouvelle adresse e-mail.
- `invitation.html` — accepter une invitation de compte.
- `recovery.html` — choisir un nouveau mot de passe.

Les trois modèles gardent `{{ .ConfirmationURL }}` : Supabase y intègre le jeton à usage limité et le retour autorisé. Ne jamais mettre le jeton ou le mot de passe dans une URL écrite en dur.

La fonction admin Edge vérifie également l’origine du navigateur. Ajouter `https://locamap-admin-staging.vercel.app` à `ADMIN_ALLOWED_ORIGINS` avant de tester les opérations de l’admin. La clé service role, les secrets SMTP et le TOTP ne sont jamais requis dans le navigateur.
