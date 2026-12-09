import Link from "next/link";
import { landingContent as c } from "@/lib/landingContent";
import styles from "./LandingFooter.module.css";

/** Footer of every landing-mode page, inside the same container as the content. */
export default function LandingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} t-small`}>
        <span>
          © {new Date().getFullYear()} {c.footer.owner}
        </span>
        <Link href={c.footer.legal.href}>{c.footer.legal.label}</Link>
      </div>
    </footer>
  );
}
