import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { SerializedAutoLinkNode, SerializedLinkNode } from '@payloadcms/richtext-lexical'
import {
  type JSXConverterArgs,
  type JSXConvertersFunction,
  RichText as LexicalRichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { SiteAnchor } from '@/i18n/client'
import { cn } from '@/utilities/cn'
import { docPath } from '@/utilities/routes'

/** Links inside text, kept in the page's language. */
function link({ node, nodesToJSX }: JSXConverterArgs<SerializedLinkNode | SerializedAutoLinkNode>) {
  const { doc, linkType, newTab, url } = node.fields
  const href =
    linkType === 'internal'
      ? doc && typeof doc.value === 'object'
        ? docPath(doc.relationTo, (doc.value as { slug?: string }).slug)
        : '/'
      : (url ?? '')
  return (
    <SiteAnchor href={href} {...(newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}>
      {nodesToJSX({ nodes: node.children })}
    </SiteAnchor>
  )
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  autolink: link,
  link,
})

type Props = {
  data?: SerializedEditorState | null
  className?: string
}

export function RichText({ data, className }: Props) {
  if (!data) return null
  return (
    <LexicalRichText
      data={data}
      converters={converters}
      className={cn('prose-site', className)}
    />
  )
}
