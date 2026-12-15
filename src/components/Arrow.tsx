import React from 'react'

import { cn } from '@/utilities/cn'

/** The "onward" arrow: points left in Hebrew and right in the left-to-right languages. `back` points the other way. */
export function Arrow({ back, className }: { back?: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn('inline-block site-ltr:-scale-x-100', className)}>
      {back ? '→' : '←'}
    </span>
  )
}
