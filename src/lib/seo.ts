import type { Metadata } from 'next'
import { isLanding } from './siteMode'

export const SITE_NAME = 'Luka Došen'
export const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

// Shared social preview image for every page (1200x630, lives in /public).
// New file name in 2027 so LinkedIn and others drop their cached preview.
export const OG_IMAGE = isLanding
  ? '/2027-lukadosen-social-landing.jpg'
  : '/2026-lukadosen-social-review.jpg'

export const OG_IMAGE_ALT = isLanding
  ? 'Luka Došen, Projektentwicklung und Planung'
  : 'Luka Došen'

/** og:image and twitter:image entries with size, type and alt text. */
export const OG_IMAGES = [
  { url: OG_IMAGE, width: 1200, height: 630, type: 'image/jpeg', alt: OG_IMAGE_ALT },
]

export const OG_LOCALE = isLanding ? 'de_CH' : 'en_US'

export const HOME_TITLE = isLanding
  ? 'Luka Došen | Projektentwicklung und Planung'
  : 'Luka Došen | Planning & Building: Projects & Systems'
export const HOME_DESCRIPTION = isLanding
  ? 'Mit Projecti begleite ich Immobilienentwickler, Investoren und private Bauherren vom ersten Entwicklungskonzept bis zur baureifen Planung.'
  : 'I plan projects and build systems. Decision frameworks, execution lessons, and transparent insights from planning to ownership. Follow the journey.'

/**
 * Build a page's Metadata with consistent Open Graph + Twitter tags and the
 * shared social image. `absoluteTitle` outputs the title verbatim (bypassing
 * the "%s | LUKA" template); `noIndex` keeps the page out of search results;
 * `path` sets the canonical URL and og:url (absolute via metadataBase).
 */
export function buildMetadata(opts: {
  title: string
  description: string
  absoluteTitle?: boolean
  noIndex?: boolean
  path?: string
}): Metadata {
  const { title, description, absoluteTitle, noIndex, path } = opts
  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: 'website',
      locale: OG_LOCALE,
      siteName: SITE_NAME,
      ...(path ? { url: path } : {}),
      title,
      description,
      images: OG_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: OG_IMAGES,
    },
  }
}

// Shared by not-found.tsx and the [...not-found] catch-all.
export const NOT_FOUND_METADATA: Metadata = buildMetadata({
  title: isLanding ? 'Seite nicht gefunden | Luka Došen' : 'Page Not Found | Luka Došen',
  description: isLanding
    ? 'Nicht jedes Projekt läuft nach Plan. Diese Seite gibt es nicht.'
    : 'Not all journeys go as planned. This page could not be found.',
  absoluteTitle: true,
  noIndex: true,
})
