# LocaMap — inscription anticipée publique

## Contexte et objectif

Créer une page d’inscription publique bilingue, séparée de l’application Expo et de l’administration LocaMap. Elle permet aux personnes qui cherchent un logement ou qui souhaitent en proposer un de créer immédiatement un compte LocaMap avec confirmation par e-mail. Les hôtes pourront reprendre leur onboarding plus tard dans l’application existante.

Le site est un nouveau dossier `waitlist/` dans le dépôt, déployé comme un troisième projet Vercel avec `waitlist/` comme racine. Il utilise le projet Supabase actuellement configuré (`uwoesteqkprwitnhfmes`, staging) jusqu’à décision de migration. Les créations de compte de l’application existante ne sont pas modifiées.

## Approche retenue

Une application Vite autonome est retenue plutôt que d’ajouter la page à l’Expo web ou de créer un dépôt distinct. Cela isole la configuration, le build et le domaine du site public tout en gardant un seul dépôt. Vercel accepte plusieurs projets issus de répertoires différents d’un même dépôt (voir [documentation Vercel sur les monorepos](https://vercel.com/docs/monorepos)).

La page utilise directement Supabase Auth avec les clés publiques disponibles côté client. Aucune clé service, aucun mot de passe et aucun secret serveur ne sont intégrés au bundle. Le rôle choisi est enregistré comme intention dans les métadonnées Auth, sans attribuer de permission hôte ou administrateur.

## Direction visuelle et contenu

La composition choisie, « Le fil du lac », utilise une grande photo locale de Gisenyi comme ouverture panoramique. Le titre et le message principal reposent sur l’image, avec un panneau transversal portant le choix de profil et le formulaire. La photo existante `src/assets/images/gisenyi_header.png` est la source de départ à vérifier avant réutilisation ou copie dans l’application autonome.

L’identité reprend les couleurs LocaMap déjà présentes : orange `#F58F20`, vert `#467434`, encre `#363636` et surface `#F7F8F6`. Le rendu doit évoquer le logement local et la confiance sans reprendre la présentation d’une marketplace concurrente ni inventer des chiffres, témoignages, évaluations ou promesses de disponibilité.

La page défile en sections :

1. En-tête léger avec identité, navigation d’ancrage et sélecteur français/anglais.
2. Héros panoramique de Gisenyi avec proposition de valeur et panneau d’inscription.
3. Choix entre « Je cherche un logement » et « Je propose un logement ».
4. Bénéfices concrets différenciés pour locataires et bailleurs, sans promesses non vérifiées.
5. Présentation simple des prochaines étapes : création, confirmation e-mail, puis utilisation de LocaMap; les bailleurs reprennent l’onboarding plus tard.
6. Section de repères de confiance s’appuyant uniquement sur les fonctionnalités effectivement présentes.
7. Pied de page bilingue avec contact existant et liens légaux ajoutables quand les documents seront fournis. Aucun document provisoire ne sera présenté comme final.

## Parcours d’inscription

Le formulaire est actif dès le déploiement, sans drapeau de blocage ni étape de validation juridique imposée dans l’interface. Les champs sont : nom complet, adresse e-mail, mot de passe et confirmation du mot de passe. Le choix de profil est requis. Une information indiquant que LocaMap enverra un e-mail de confirmation doit précéder l’envoi.

À la soumission, la page appelle `supabase.auth.signUp` avec le nom complet et une intention de profil stable, par exemple `signup_intent: "tenant" | "landlord"`. Cette métadonnée exprime seulement le choix de parcours. Elle ne doit pas servir à contrôler un accès, publier une annonce ou créer des privilèges.

Le retour de confirmation doit viser une URL du domaine public configurée par variable d’environnement, avec une route de rappel dédiée. Après confirmation, afficher un état de succès bilingue. Le parcours ne lance pas l’onboarding hôte automatiquement; la personne pourra continuer plus tard dans l’application LocaMap. L’URL de rappel doit être autorisée dans la configuration Auth du projet Supabase avant lancement.

## Langues et accessibilité

Le français et l’anglais sont disponibles sur toutes les sections, les validations, les messages d’erreur et les états de confirmation. Le français est la langue initiale; le choix de langue reste accessible et mémorisé côté navigateur.

Le site doit être utilisable au clavier, avec labels explicites, focus visible, contrastes lisibles, erreurs associées aux champs et annonces accessibles de statut. Il doit s’adapter aux petits écrans et respecter `prefers-reduced-motion`. Les animations de défilement restent sobres et non nécessaires à la compréhension.

## États et erreurs

- Envoi en cours : bouton désactivé et indicateur accessible, avec garde contre la double soumission.
- Inscription réussie avec vérification e-mail requise : expliquer qu’il faut consulter sa boîte de réception.
- Adresse déjà inscrite, mot de passe invalide, connexion absente ou panne Supabase : message localisé, compréhensible et associé au formulaire.
- Confirmation e-mail : écran ou état dédié, avec possibilité de revenir à l’accueil.
- Le mot de passe n’est jamais écrit dans les logs, l’URL, le stockage local ou les outils d’analytique.

## Architecture et déploiement

Le nouveau dossier `waitlist/` est autonome : `package.json`, configuration Vite/TypeScript, fichiers source, ressources publiques et documentation de déploiement propres. Les dépendances ne doivent pas modifier celles de l’application Expo ou du dossier `admin/`.

La configuration utilise des variables Vite publiques dédiées à l’URL et à la clé anon du projet Supabase, ainsi qu’à l’URL publique de confirmation. Les exemples d’environnement ne contiennent aucune clé secrète. Un troisième projet Vercel pointe sur ce dépôt avec Root Directory `waitlist/`; domaine et valeurs d’environnement sont configurés séparément des deux projets existants. Les réécritures nécessaires à la route de confirmation sont prévues.

Le déploiement n’est prêt que si les variables sont renseignées, que l’URL de rappel du site est autorisée dans Supabase, que le build autonome réussit, et que le flux réel (création, e-mail, retour confirmé) a été vérifié sur le projet de staging. La publication Vercel exige les accès correspondants et la disponibilité des services externes.

## Hors périmètre

- Modifier l’application Expo, l’admin, les fonctions Supabase existantes ou leurs politiques.
- Créer un projet Supabase de production ou migrer les comptes staging.
- Faire l’onboarding bailleur sur cette page.
- Ajouter des conditions d’utilisation ou une politique de confidentialité provisoires, afficher de faux liens légaux, ou bloquer l’inscription en attendant ces documents.
- Ajouter une connexion sociale, une liste d’attente séparée, des analyses comportementales ou une collecte supplémentaire.

## Critères d’acceptation

1. Une application Vite indépendante existe dans `waitlist/` et n’altère ni Expo à la racine ni l’admin.
2. Le parcours est complet en français et en anglais et respecte la composition « Le fil du lac » sur mobile et grand écran.
3. Le formulaire actif crée un utilisateur Supabase confirmé par e-mail avec nom et intention de rôle; l’intention n’accorde aucun droit.
4. Le lien e-mail revient sur le domaine configuré et présente l’état de confirmation.
5. Les erreurs courantes sont compréhensibles, accessibles et localisées; les doubles envois sont évités.
6. Aucun secret privé, mot de passe ou document légal fictif n’est livré dans le bundle.
7. Les instructions permettent de déployer ce dossier comme projet Vercel indépendant et documentent les variables et l’URL Auth à autoriser.
