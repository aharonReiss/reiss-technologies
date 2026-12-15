import { slugField as payloadSlugField } from 'payload'
import type { RowField } from 'payload'

import { defaultLocale } from '@/i18n/config'
import { slugify } from '@/utilities/routes'

/** Slug in the sidebar, auto-generated from `title`, Hebrew-friendly. */
export const slugField = (useAsSlug = 'title'): RowField =>
  payloadSlugField({
    useAsSlug,
    position: 'sidebar',
    // One address for all languages, taken from the Hebrew title: editing a translation never changes it.
    slugify: ({ data, req, valueToSlugify }) =>
      data?.slug && req?.locale && req.locale !== defaultLocale ? (data.slug as string) : slugify(valueToSlugify),
    overrides: (field) => {
      const [checkbox, slug] = field.fields as [any, any]
      if (checkbox) checkbox.label = 'צור כתובת אוטומטית מהכותרת'
      if (slug) {
        slug.label = 'כתובת (Slug)'
        slug.admin = {
          ...slug.admin,
          description: 'החלק בכתובת ה־URL. לדוגמה: about → /about',
        }
      }
      return field
    },
  })
