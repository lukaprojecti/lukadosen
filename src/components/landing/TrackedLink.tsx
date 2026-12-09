"use client";

import type { AnchorHTMLAttributes } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** GA4 `link_id`, e.g. "call_buchen". */
  trackingId: string;
};

/**
 * Outbound link that reports a GA4 `select_content` event with `link_id` and
 * `link_url` on click. gtag only exists on Vercel production (see layout), so
 * previews and local builds send nothing. The link opens in a new tab, so the
 * event has time to leave before anything unloads.
 */
export default function TrackedLink({ trackingId, href, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      href={href}
      onClick={(event) => {
        window.gtag?.("event", "select_content", {
          content_type: "outbound_link",
          link_id: trackingId,
          link_url: href,
        });
        onClick?.(event);
      }}
    />
  );
}
