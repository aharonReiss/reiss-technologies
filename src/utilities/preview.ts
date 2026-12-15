import type { CollectionConfig } from 'payload'

import { type Locale, defaultLocale, localePath } from '@/i18n/config'

import { docPath, getServerURL } from './routes'

/** Admin "Preview" button and live preview pointing at the document's public URL. */
export const previewFor = (collection: string): NonNullable<CollectionConfig['admin']> => ({
  preview: (doc, { locale }) =>
    `${getServerURL()}${localePath((locale as Locale) || defaultLocale, docPath(collection, doc?.slug as string))}`,
  livePreview: {
    url: ({ data, locale }) =>
      `${getServerURL()}${localePath((locale?.code as Locale) || defaultLocale, docPath(collection, data?.slug as string))}`,
  },
})
