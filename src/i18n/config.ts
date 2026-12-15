/**
 * The site's languages. Hebrew is the default and keeps its original addresses
 * (/about); the others live under their own prefix (/en/about, /fr/about).
 * Plain data and helpers, safe to import anywhere (server, client, proxy, CMS).
 */
export const locales = ['he', 'en', 'fr'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'he'

export const localeMeta: Record<Locale, { label: string; short: string; dir: 'rtl' | 'ltr'; intl: string; og: string }> = {
  he: { label: 'עברית', short: 'עב', dir: 'rtl', intl: 'he-IL', og: 'he_IL' },
  en: { label: 'English', short: 'EN', dir: 'ltr', intl: 'en-GB', og: 'en_US' },
  fr: { label: 'Français', short: 'FR', dir: 'ltr', intl: 'fr-FR', og: 'fr_FR' },
}

export const isLocale = (v: unknown): v is Locale => locales.includes(v as Locale)

/** "/en/about" → "/about"; a path without a language prefix is returned as it is. */
export function stripLocale(path: string): string {
  const [, first] = path.split(/[/?#]/)
  if (!isLocale(first)) return path
  const rest = path.slice(first.length + 1)
  return rest.startsWith('/') ? rest : `/${rest}`
}

/** A site path in a given language: ("en", "/about") → "/en/about". External links, files and anchors are untouched. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  if (/^\/(api|admin|admin-pwa|onboarding|brand|_next)(\/|$)/.test(path) || /^\/[^?#]*\.[a-z0-9]+([?#]|$)/i.test(path)) return path
  const bare = stripLocale(path)
  if (locale === defaultLocale) return bare
  return bare === '/' ? `/${locale}` : `/${locale}${bare.replace(/^\/(?=[?#])/, '')}`
}
