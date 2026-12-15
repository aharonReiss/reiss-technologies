'use client'

import React from 'react'

import { localeMeta, localePath, locales } from '@/i18n/config'
import { useLocale, useSitePath, useUI } from '@/i18n/client'
import { cn } from '@/utilities/cn'

/**
 * The same page in the other languages. Plain links that load the page in full:
 * direction, fonts and the pre-hydration script all change with the language.
 */
export function LanguageSwitcher({ className, full }: { className?: string; full?: boolean }) {
  const current = useLocale()
  const path = useSitePath()
  const t = useUI()
  return (
    <nav aria-label={t.language} className={className}>
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-label={localeMeta[l].label}
              aria-current={l === current ? 'true' : undefined}
              className={cn(
                'grid min-h-9 min-w-9 place-items-center rounded-full px-2 text-sm font-semibold no-underline transition',
                full && 'min-h-11 px-4 text-base',
                l === current ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white',
              )}
            >
              {full ? localeMeta[l].label : localeMeta[l].short}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
