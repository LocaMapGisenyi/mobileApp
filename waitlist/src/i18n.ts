import { useEffect, useState } from 'react';

export const messages = {
  fr: {
    skip: 'Aller au contenu',
    brandTagline: 'Habiter autrement',
    navHomes: 'Les logements',
    navHow: 'Comment ça marche',
    navAbout: 'Notre approche',
    language: 'Langue',
    heroEyebrow: 'Votre prochain chez-vous commence ici',
    heroTitle: 'Un endroit à vous.\nUne ville à découvrir.',
    heroText: 'Trouvez un logement qui vous ressemble ou partagez le vôtre, simplement et en toute confiance.',
    formEyebrow: 'Bienvenue chez vous',
    formTitle: 'Commencez avec LocaMap',
    formIntro: 'Créez votre compte gratuitement. Nous vous enverrons un e-mail pour confirmer votre adresse.',
    roleLabel: 'Je souhaite…',
    tenantRole: 'Trouver un logement',
    tenantHint: 'Je cherche un endroit où vivre',
    landlordRole: 'Proposer un logement',
    landlordHint: 'J’ai un espace à partager',
    name: 'Nom complet',
    namePlaceholder: 'Votre nom',
    email: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    password: 'Mot de passe',
    passwordPlaceholder: 'Au moins 6 caractères',
    confirmPassword: 'Confirmer le mot de passe',
    createAccount: 'Créer mon compte',
    creatingAccount: 'Création en cours…',
    checkInboxTitle: 'Vérifiez votre boîte e-mail',
    checkInbox: 'Un lien de confirmation vient d’être envoyé à {{email}}. Ouvrez-le pour activer votre compte.',
    accountReadyTitle: 'Votre compte est prêt',
    accountReady: 'Votre compte LocaMap a été créé. Vous pouvez maintenant ouvrir l’application.',
    callbackTitle: 'Adresse confirmée',
    callbackText: 'Votre e-mail est confirmé. Votre compte LocaMap est prêt à être utilisé.',
    callbackErrorTitle: 'Confirmation à reprendre',
    callbackError: 'Ce lien ne permet pas de confirmer votre adresse. Demandez un nouveau lien de confirmation depuis l’application.',
    backHome: 'Retour à l’accueil',
    callbackChecking: 'Vérification de votre confirmation…',
    benefitsEyebrow: 'Un meilleur départ',
    benefitsTitle: 'Le bon logement change tout.',
    benefitsText: 'LocaMap rapproche les personnes et les logements, avec des informations claires et des échanges simples.',
    tenantBenefitTitle: 'Pour trouver votre place',
    tenantBenefitText: 'Explorez des logements au Rwanda, comparez les détails et échangez avec les hôtes avant de faire votre choix.',
    landlordBenefitTitle: 'Pour accueillir à votre façon',
    landlordBenefitText: 'Présentez votre logement et gardez la main sur les demandes. Vous pourrez compléter votre espace hôte plus tard.',
    howEyebrow: 'Simplement, étape par étape',
    howTitle: 'De la découverte à la rencontre.',
    stepOneTitle: 'Créez votre compte',
    stepOneText: 'Quelques informations suffisent pour commencer.',
    stepTwoTitle: 'Explorez LocaMap',
    stepTwoText: 'Découvrez les logements et contactez les hôtes depuis l’application.',
    stepThreeTitle: 'Continuez à votre rythme',
    stepThreeText: 'Les hôtes peuvent compléter leur onboarding quand ils sont prêts.',
    trustEyebrow: 'Pensé pour la vie locale',
    trustTitle: 'Des informations utiles. Des échanges directs.',
    trustText: 'Consultez les détails partagés par les hôtes, posez vos questions et convenez des prochaines étapes ensemble.',
    trustPointOne: 'Des annonces soumises à revue avant publication',
    trustPointTwo: 'Des demandes et échanges rassemblés dans l’application',
    trustPointThree: 'Des prix affichés en francs rwandais',
    closingEyebrow: 'La suite commence ici',
    closingTitle: 'Faisons place à votre prochain chapitre.',
    closingCta: 'Créer mon compte',
    footerNote: 'Une façon plus simple de trouver sa place au Rwanda.',
    footerContact: 'Une question ?',
    footerRights: 'Tous droits réservés.',
    errorRequired: 'Ce champ est obligatoire.',
    errorEmail: 'Entrez une adresse e-mail valide.',
    errorPasswordLength: 'Le mot de passe doit contenir au moins 6 caractères.',
    errorPasswordMatch: 'Les mots de passe ne correspondent pas.',
    errorChooseRole: 'Choisissez votre parcours pour continuer.',
    errorDuplicate: 'Cette adresse e-mail a déjà un compte. Essayez de vous connecter.',
    errorWeakPassword: 'Choisissez un mot de passe plus sûr.',
    errorNetwork: 'Connexion impossible. Vérifiez votre réseau puis réessayez.',
    errorGeneric: 'Nous n’avons pas pu créer votre compte. Réessayez dans un instant.',
    errorConfig: 'Le service d’inscription n’est pas encore configuré. Réessayez plus tard.',
  },
  en: {
    skip: 'Skip to content',
    brandTagline: 'A place to belong',
    navHomes: 'Find a home',
    navHow: 'How it works',
    navAbout: 'Our approach',
    language: 'Language',
    heroEyebrow: 'Your next place starts here',
    heroTitle: 'A place of your own.\nA city to discover.',
    heroText: 'Find a home that feels right or share yours, simply and with confidence.',
    formEyebrow: 'Make yourself at home',
    formTitle: 'Get started with LocaMap',
    formIntro: 'Create your free account. We’ll email you to confirm your address.',
    roleLabel: 'I want to…',
    tenantRole: 'Find a home',
    tenantHint: 'I’m looking for a place to live',
    landlordRole: 'Share a home',
    landlordHint: 'I have a place to offer',
    name: 'Full name',
    namePlaceholder: 'Your name',
    email: 'Email address',
    emailPlaceholder: 'you@example.com',
    password: 'Password',
    passwordPlaceholder: 'At least 6 characters',
    confirmPassword: 'Confirm password',
    createAccount: 'Create my account',
    creatingAccount: 'Creating your account…',
    checkInboxTitle: 'Check your inbox',
    checkInbox: 'A confirmation link was sent to {{email}}. Open it to activate your account.',
    accountReadyTitle: 'Your account is ready',
    accountReady: 'Your LocaMap account has been created. You can now open the app.',
    callbackTitle: 'Email confirmed',
    callbackText: 'Your email is confirmed. Your LocaMap account is ready to use.',
    callbackErrorTitle: 'Confirmation needed',
    callbackError: 'This link could not confirm your address. Request a new confirmation link from the app.',
    backHome: 'Back to home',
    callbackChecking: 'Checking your confirmation…',
    benefitsEyebrow: 'A better start',
    benefitsTitle: 'The right place changes everything.',
    benefitsText: 'LocaMap brings people and homes closer, with clear details and easy conversations.',
    tenantBenefitTitle: 'Find your place',
    tenantBenefitText: 'Explore homes in Rwanda, compare the details and talk with hosts before you decide.',
    landlordBenefitTitle: 'Welcome people your way',
    landlordBenefitText: 'Present your place and manage requests. You can complete your host setup later.',
    howEyebrow: 'One step at a time',
    howTitle: 'From discovery to connection.',
    stepOneTitle: 'Create your account',
    stepOneText: 'A few details are all you need to get started.',
    stepTwoTitle: 'Explore LocaMap',
    stepTwoText: 'Discover homes and reach out to hosts in the app.',
    stepThreeTitle: 'Move at your own pace',
    stepThreeText: 'Hosts can finish setting up their space when they’re ready.',
    trustEyebrow: 'Made for local living',
    trustTitle: 'Useful details. Direct conversations.',
    trustText: 'Review the details hosts share, ask your questions and agree on next steps together.',
    trustPointOne: 'Listings are reviewed before publication',
    trustPointTwo: 'Requests and conversations live in the app',
    trustPointThree: 'Prices shown in Rwandan francs',
    closingEyebrow: 'Your next chapter starts here',
    closingTitle: 'Let’s make room for what comes next.',
    closingCta: 'Create my account',
    footerNote: 'A simpler way to find your place in Rwanda.',
    footerContact: 'Questions?',
    footerRights: 'All rights reserved.',
    errorRequired: 'This field is required.',
    errorEmail: 'Enter a valid email address.',
    errorPasswordLength: 'Your password must be at least 6 characters.',
    errorPasswordMatch: 'The passwords do not match.',
    errorChooseRole: 'Choose your path to continue.',
    errorDuplicate: 'This email already has an account. Try signing in.',
    errorWeakPassword: 'Choose a stronger password.',
    errorNetwork: 'Could not connect. Check your network and try again.',
    errorGeneric: 'We could not create your account. Please try again shortly.',
    errorConfig: 'Signup is not configured yet. Please try again later.',
  },
} as const;

export type Locale = keyof typeof messages;
export type MessageKey = keyof typeof messages.fr;
type MessageParams = Record<string, string>;
const STORAGE_KEY = 'locamap-public-signup-locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Storage can be disabled; the browser language remains a best-effort hint.
  }
  return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The current page still changes language if browser storage is unavailable.
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = (key: MessageKey, params?: MessageParams) => {
    let value: string = messages[locale][key];
    if (params) {
      for (const [name, replacement] of Object.entries(params)) {
        value = value.replaceAll(`{{${name}}}`, replacement);
      }
    }
    return value;
  };

  return { locale, setLocale, t };
}
