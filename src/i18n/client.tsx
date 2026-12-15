'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import React, { createContext, useContext } from 'react'

import { type Locale, defaultLocale, localePath, stripLocale } from './config'
import { ui } from './ui'

const LocaleContext = createContext<Locale>(defaultLocale)

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>
}

export const useLocale = () => useContext(LocaleContext)
export const useUI = () => ui[useLocale()]

/**
 * The page's path without its language ("/about" for /about, /en/about and the
 * internal /he/about alike), so the server and the browser always agree on it.
 */
export const useSitePath = () => stripLocale(usePathname())

/** next/link that stays in the visitor's language. Site links are always written without a prefix. */
export function SiteLink({ href, ...props }: Omit<React.ComponentProps<typeof NextLink>, 'href'> & { href: string }) {
  return <NextLink href={localePath(useLocale(), href)} {...props} />
}

/** The same for a plain <a>: new tabs, and links that load the page in full. */
export function SiteAnchor({ href, ...props }: React.ComponentProps<'a'>) {
  const locale = useLocale()
  return <a href={href && localePath(locale, href)} {...props} />
}
