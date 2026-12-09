import Link from "next/link";
import { Icon } from "./icons";
import LandingFooter from "./LandingFooter";
import styles from "./LandingShell.module.css";

/** Page frame for /legal in landing mode: same container and footer as the landing page. */
export default function LandingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell} data-schimmer>
      <div className={styles.content}>
        <Link href="/" className={`t-small ${styles.back}`}>
          <Icon name="arrow-left" />
          Zurück
        </Link>
        {children}
      </div>
      <LandingFooter />
    </div>
  );
}
