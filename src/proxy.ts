import { NextResponse, type NextRequest } from 'next/server'
import { Pool } from 'pg'

import { defaultLocale, isLocale, stripLocale } from '@/i18n/config'
import { RESERVED_SLUGS, SHORT_LINK_SLUG, shortLinkTarget } from '@/utilities/shortLinks'

/**
 * Two jobs, for every page address on the site:
 *
 * - Languages: pages live under /[lang]. English and French show it in the address
 *   (/en/about); Hebrew keeps its original one (/about), rewritten to /he/about here.
 * - Short links: /<slug> → 302 to the destination set in the admin (קישורים קצרים).
 *   One query finds an active link and counts the visit; anything else falls
 *   through to the site as usual (a page, or the regular 404).
 */
const globalForPool = globalThis as unknown as { shortLinksPool?: Pool }
const pool = (globalForPool.shortLinksPool ??= new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 3,
}))

/** Behind nginx the request's own origin can be the internal one; the site URL is not. */
const siteOrigin = (request: NextRequest) => process.env.NEXT_PUBLIC_SERVER_URL || request.nextUrl.origin

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const first = pathname.split('/')[1]

  if (first === defaultLocale) {
    // One address per page: /he/about is /about.
    return NextResponse.redirect(new URL(stripLocale(pathname) + search, siteOrigin(request)), 308)
  }
  if (isLocale(first)) return NextResponse.next()

  return (await shortLink(request)) ?? hebrew(request)
}

function hebrew(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${url.pathname === '/' ? '' : url.pathname}`
  return NextResponse.rewrite(url)
}

async function shortLink(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice(1).toLowerCase()
  if (!SHORT_LINK_SLUG.test(slug) || RESERVED_SLUGS.has(slug)) return null

  let destination: string | undefined
  try {
    const { rows } = await pool.query<{ destination: string }>(
      'UPDATE short_links SET clicks = COALESCE(clicks, 0) + 1 WHERE slug = $1 AND active = true RETURNING destination',
      [slug],
    )
    destination = rows[0]?.destination
  } catch (error) {
    // A database hiccup must never take the page down: carry on to the site.
    console.error('[short-links]', error)
  }
  if (!destination) return null

  const response = NextResponse.redirect(
    shortLinkTarget(destination, siteOrigin(request), request.nextUrl.searchParams),
    302,
  )
  response.headers.set('Cache-Control', 'no-store')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

/** Pages only: never files (a dot in the last segment) or the admin, API, client questionnaire and Next internals. */
export const config = {
  matcher: ['/', '/((?!(?:admin|admin-pwa|api|_next|onboarding)(?:/|$)|.*\\.[^/]*$).+)'],
}
