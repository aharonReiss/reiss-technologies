import { SiteLink as Link } from '@/i18n/client'
import React from 'react'
import { getUI } from '@/i18n/server'

export default async function NotFound() {
  const t = await getUI()
  return (
    <section className="grid min-h-[80vh] place-items-center pt-24 text-center">
      <div className="container-site">
        <p dir="ltr" className="font-display text-8xl font-extrabold text-brand md:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">{t.notFoundTitle}</h1>
        <p className="mt-4 text-lg">{t.notFoundText}</p>
        <Link href="/" className="btn-primary mt-10">
          {t.backHome}
        </Link>
      </div>
    </section>
  )
}
