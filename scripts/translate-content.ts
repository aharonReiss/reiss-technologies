/**
 * Fills the English and French versions of the CMS content from src/i18n/content.json,
 * matching by the Hebrew text. Safe to run again: a translation that already exists
 * (edited in the admin, say) is kept, and Hebrew text is never touched.
 *
 *   pnpm payload run scripts/translate-content.ts            fill what is missing
 *   pnpm payload run scripts/translate-content.ts -- --check only report what is missing
 *
 * Drafts are skipped: only published content is on the site.
 */
import { getPayload, type CollectionSlug, type GlobalSlug } from 'payload'

import config from '@payload-config'

import content from '../src/i18n/content.json'

const check = process.argv.includes('--check')
const payload = await getPayload({ config })

type Target = 'en' | 'fr'
const dictionary = new Map(content.map((row) => [row.he, row]))
const hebrew = /[\u0590-\u05FF]/
const missing = new Set<string>()

/** Keys that are never translated text, whatever they hold. */
const SKIP = new Set(['id', 'slug', 'blockName', 'blockType', 'filename', 'url', 'anchor', 'createdAt', 'updatedAt'])

/**
 * The Hebrew document with every text in the target language; existing translations win.
 * Hebrew in their place is not one: an untranslated field can hold its Hebrew default.
 */
function translate(he: unknown, existing: unknown, locale: Target, key = ''): unknown {
  if (typeof he === 'string') {
    if (SKIP.has(key)) return he
    if (typeof existing === 'string' && existing && existing !== he && !(hebrew.test(existing) && dictionary.has(he))) return existing
    const row = dictionary.get(he)
    if (row) return row[locale]
    if (hebrew.test(he)) missing.add(he)
    return he
  }
  if (Array.isArray(he)) {
    const rows = Array.isArray(existing) ? existing : []
    return he.map((v, i) => {
      const id = v && typeof v === 'object' ? (v as { id?: unknown }).id : undefined
      const match = id ? rows.find((r) => r && typeof r === 'object' && (r as { id?: unknown }).id === id) : rows[i]
      return translate(v, match, locale, key)
    })
  }
  if (he && typeof he === 'object') {
    const other = (existing && typeof existing === 'object' ? existing : {}) as Record<string, unknown>
    return Object.fromEntries(Object.entries(he).map(([k, v]) => [k, translate(v, other[k], locale, k)]))
  }
  return he
}

const without = (doc: object, ...keys: string[]) =>
  Object.fromEntries(Object.entries(doc).filter(([k]) => !keys.includes(k)))

// Text the files themselves carry (names, sizes) stays; only the descriptions are translated.
const mediaText = (doc: object) => {
  const { alt, caption } = doc as { alt?: string; caption?: string }
  return { alt, ...(caption ? { caption } : {}) }
}

const collections = ['media', 'categories', 'testimonials', 'faqs', 'clients', 'services', 'projects', 'posts', 'pages'] as const
const globals = ['header', 'footer', 'site-settings'] as const
const common = { depth: 0, fallbackLocale: false, context: { disableRevalidate: true } } as const

for (const collection of collections) {
  const { docs } = await payload.find({ collection: collection as CollectionSlug, limit: 0, pagination: false, locale: 'he', ...common })
  let count = 0
  for (const doc of docs as unknown as ({ id: number; _status?: string; placeholder?: boolean } & object)[]) {
    if (doc._status === 'draft' || doc.placeholder) continue
    for (const locale of ['en', 'fr'] as const) {
      const existing = await payload.findByID({ collection: collection as CollectionSlug, id: doc.id, locale, ...common })
      const source = collection === 'media' ? mediaText(doc) : without(doc, 'id', 'createdAt', 'updatedAt', '_order')
      const data = translate(source, existing, locale) as never
      if (!check) await payload.update({ collection: collection as CollectionSlug, id: doc.id, locale, data, ...common })
    }
    count++
  }
  console.log(`${collection}: ${count}`)
}

for (const slug of globals) {
  const doc = await payload.findGlobal({ slug: slug as GlobalSlug, locale: 'he', ...common })
  for (const locale of ['en', 'fr'] as const) {
    const existing = await payload.findGlobal({ slug: slug as GlobalSlug, locale, ...common })
    const data = translate(without(doc, 'id', 'createdAt', 'updatedAt', 'globalType'), existing, locale) as never
    if (!check) await payload.updateGlobal({ slug: slug as GlobalSlug, locale, data, ...common })
  }
  console.log(slug)
}

if (missing.size) console.log(`No translation for ${missing.size} text(s), left in Hebrew:\n- ${[...missing].join('\n- ')}`)
else console.log('Everything has a translation.')
process.exit(0)
