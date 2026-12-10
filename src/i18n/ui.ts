/**
 * UI strings and locale helpers.
 *
 * Page *content* belongs in content collections / .astro pages. This file is
 * only for chrome: navigation, footer, buttons, skip links.
 *
 * German here is real German, not machine output. If a string has no reviewed
 * translation yet, leave it in English and mark it — see the gsa-content skill.
 */

export const languages = {
  en: 'English',
  de: 'Deutsch',
} as const;

export const defaultLang = 'en' satisfies keyof typeof languages;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    'site.name': 'Global Sushi Academy',
    'site.tagline': 'Authentic Japanese Sushi Training in Lübeck',
    'nav.courses': 'Courses',
    'nav.about': 'About',
    'nav.certification': 'Certification',
    'nav.international': 'International Students',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.career': 'Career',
    'nav.faq': 'FAQ',
    'nav.skip': 'Skip to main content',
    'nav.menu': 'Menu',
    'footer.legal': 'Legal',
    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy Policy',
    'footer.rights': 'All rights reserved.',
    'footer.years': 'to',
    'contact.phone': 'Phone',
    'contact.whatsapp': 'WhatsApp',
    'beta.notice': 'Beta version: this website is a work in progress. Content, prices and course details may still change.',
    'lang.switch': 'Sprache wechseln Deutsch',
    'cta.courses': 'View courses',
    'cta.contact': 'Contact us',
    '404.title': 'Page not found',
    '404.body':
      'That page is unavailable. It may have moved during our recent website update. Please return to the homepage to view our current courses.',
    '404.description':
      'That page is unavailable. Return to the Global Sushi Academy homepage to explore our courses in Lübeck.',
    '404.home': 'Go to the homepage',
  },
  de: {
    'site.name': 'Global Sushi Academy',
    'site.tagline': 'Authentische japanische Sushiausbildung in Lübeck',
    'nav.courses': 'Kurse',
    'nav.about': 'Über uns',
    'nav.certification': 'Zertifikat',
    'nav.international': 'Internationale Studierende',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Kontakt',
    'nav.career': 'Karriere',
    'nav.faq': 'FAQ',
    'nav.skip': 'Zum Hauptinhalt springen',
    'nav.menu': 'Menü',
    'footer.legal': 'Rechtliches',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutzerklärung',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.years': 'bis',
    'contact.phone': 'Telefon',
    'contact.whatsapp': 'WhatsApp',
    'beta.notice': 'Beta-Version: Diese Website befindet sich im Aufbau. Inhalte, Preise und Kursdetails können sich noch ändern.',
    'lang.switch': 'Switch language English',
    'cta.courses': 'Kurse ansehen',
    'cta.contact': 'Kontakt aufnehmen',
    '404.title': 'Seite nicht gefunden',
    '404.body':
      'Diese Seite ist aktuell nicht verfügbar. Möglicherweise wurde sie bei der Überarbeitung unserer Website verschoben. Kehren Sie gerne zur Startseite zurück, um unsere Kurse anzusehen.',
    '404.description':
      'Diese Seite ist aktuell nicht verfügbar. Kehren Sie zur Startseite der Global Sushi Academy zurück.',
    '404.home': 'Zur Startseite',
  },
} as const;

/** Pages that exist in German. Other German links fall back to English. */
const germanPages = new Set([
  '/',
  '/courses',
  '/about',
  '/career',
  '/certification',
  '/international-students',
  '/contact',
  '/gallery',
  '/impressum',
  '/datenschutz',
]);

export function hasTranslation(lang: Lang, path: string): boolean {
  if (lang === defaultLang) return true;
  const clean = path.replace(/\/$/, '') || '/';
  return germanPages.has(clean) || clean.startsWith('/courses/');
}

/** Read the locale out of a URL pathname. Falls back to the default locale. */
export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang as Lang;
  return defaultLang;
}

/** Returns a `t('key')` function bound to a locale. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Build a path for the given locale.
 * `localePath('en', '/courses')` -> '/courses'
 * `localePath('de', '/courses')` -> '/de/courses'
 */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang !== defaultLang && !hasTranslation(lang, clean)) return clean;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '' : clean}`;
}

/** The same page in the other locale, for the language switcher. */
export function alternatePath(lang: Lang, url: URL): string {
  const other: Lang = lang === 'en' ? 'de' : 'en';
  const stripped = lang === defaultLang
    ? url.pathname
    : url.pathname.replace(new RegExp(`^/${lang}`), '') || '/';
  return localePath(other, stripped);
}

/** Whether the current page has a version in the other locale. */
export function hasAlternate(lang: Lang, url: URL): boolean {
  if (lang !== defaultLang) return true;
  return hasTranslation('de', url.pathname);
}
