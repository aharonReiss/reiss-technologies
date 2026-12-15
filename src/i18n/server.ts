import { lang } from 'next/root-params'

import { defaultLocale, isLocale, type Locale } from './config'
import { ui } from './ui'

/** The language of the page being rendered: the [lang] segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang()
  return isLocale(value) ? value : defaultLocale
}

export const getUI = async () => ui[await getLocale()]
