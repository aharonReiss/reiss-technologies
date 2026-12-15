import { notFound } from 'next/navigation'

/** Any address no other page claims: the site's own 404, in the visitor's language. */
export default function UnknownPage() {
  notFound()
}
