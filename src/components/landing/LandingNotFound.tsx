import Link from "next/link";
import { landingContent as c } from "@/lib/landingContent";
import { LandingTitle } from "./LandingPage";
import LandingFooter from "./LandingFooter";
import { Icon } from "./icons";
import styles from "./LandingPage.module.css";

/** 404 in landing mode, built from the landing page's own layout and styles. */
export default function LandingNotFound() {
  return (
    <div className={styles.page} data-schimmer>
      <main className={styles.main}>
        <div className={styles.content}>
          <p className={`t-label ${styles.eyebrow}`}>{c.notFound.eyebrow}</p>
          <LandingTitle lines={c.notFound.title.lines} accent={c.notFound.title.accent} />
          <nav aria-label="Navigation" className={styles.buttons}>
            <Link href="/" className={`${styles.button} ${styles.primary}`}>
              <Icon name="house" />
              {c.notFound.cta}
            </Link>
          </nav>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
