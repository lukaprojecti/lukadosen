import { Fragment } from "react";
import Image from "next/image";
import { landingContent as c } from "@/lib/landingContent";
import { Icon } from "./icons";
import LandingFooter from "./LandingFooter";
import LandingJsonLd from "./LandingJsonLd";
import TrackedLink from "./TrackedLink";
import styles from "./LandingPage.module.css";

/**
 * Title in fixed lines: every entry of `lines` ends with a <br>, the accent
 * follows in <em> (green, not italic). The trailing space keeps the heading
 * one sentence for screen readers.
 */
export function LandingTitle({ lines, accent }: { lines: string[]; accent: string }) {
  return (
    <h1 className={`t-display ${styles.title}`}>
      {lines.map((line) => (
        <Fragment key={line}>
          {line}{" "}
          <br />
        </Fragment>
      ))}
      <em>{accent}</em>
    </h1>
  );
}

export default function LandingPage() {
  return (
    <div className={styles.page} data-schimmer>
      <LandingJsonLd />
      <main className={styles.main}>
        <div className={styles.content}>
          <Image
            src={c.portrait.src}
            alt={c.portrait.alt}
            width={96}
            height={96}
            sizes="96px"
            priority
            className={styles.portrait}
          />

          <p className={`t-label ${styles.eyebrow}`}>{c.eyebrow}</p>

          <LandingTitle lines={c.title.lines} accent={c.title.accent} />

          <p className={`t-lead ${styles.intro}`}>
            {c.intro.before}
            <a href={c.intro.link.href} target="_blank" rel="noopener noreferrer">
              {c.intro.link.label}
            </a>
            {c.intro.after}
          </p>

          <nav aria-label="Kontakt" className={styles.buttons}>
            {c.links.map((link) => (
              <TrackedLink
                key={link.href}
                href={link.href}
                trackingId={link.trackingId}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.button} ${link.variant === "primary" ? styles.primary : styles.secondary}`}
              >
                <Icon name={link.icon} />
                {link.label}
              </TrackedLink>
            ))}
          </nav>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
