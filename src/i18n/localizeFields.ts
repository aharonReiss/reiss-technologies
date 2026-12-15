import type { Block, CollectionConfig, Field, GlobalConfig } from 'payload'

/**
 * Text the visitor reads is translated per language; everything else is shared.
 * Every text, textarea and rich text field becomes localized, except the names
 * below, which are addresses, identifiers or facts that are the same in all languages.
 */
const SHARED = new Set([
  'slug',
  'url',
  'anchor',
  'tone',
  'websiteUrl',
  'statementUrl',
  'siteName',
  'phone',
  'whatsapp',
  'ga4Id',
  'gscVerification',
])
const TRANSLATED_TYPES = new Set(['text', 'textarea', 'richText'])

// A block is shared by several collections: localize each one once and keep its identity.
const blocks = new WeakMap<Block, Block>()
const localizeBlock = (block: Block): Block => {
  const done = blocks.get(block)
  if (done) return done
  const next = { ...block, fields: localizeFields(block.fields) }
  blocks.set(block, next)
  return next
}

export function localizeFields(fields: Field[]): Field[] {
  return fields.map((field) => {
    if (field.type === 'tabs') {
      return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: localizeFields(tab.fields) })) } as Field
    }
    if (field.type === 'blocks') return { ...field, blocks: field.blocks.map(localizeBlock) } as Field
    if ('fields' in field) return { ...field, fields: localizeFields(field.fields) } as Field
    if ('name' in field && TRANSLATED_TYPES.has(field.type) && !SHARED.has(field.name)) {
      return { ...field, localized: true } as Field
    }
    return field
  })
}

export const localized = <T extends CollectionConfig | GlobalConfig>(config: T): T => ({
  ...config,
  fields: localizeFields(config.fields),
})
