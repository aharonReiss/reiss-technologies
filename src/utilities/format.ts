import { type Locale, localeMeta } from '@/i18n/config'

/** "3,500 ₪" in Hebrew, "₪3,500" in English, "3 500 ₪" in French. */
export const formatPrice = (price: number, locale: Locale) => {
  const n = new Intl.NumberFormat(localeMeta[locale].intl).format(price)
  return locale === 'en' ? `₪${n}` : `${n} ₪`
}

export const formatDate = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(localeMeta[locale].intl, { dateStyle: 'long' }).format(new Date(date))
