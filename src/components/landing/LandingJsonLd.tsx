import { landingContent as c } from "@/lib/landingContent";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * Structured data for the landing page: ProfilePage about the Person, plus the
 * WebSite. Only facts that stand on the page or in the imprint.
 */
export default function LandingJsonLd() {
  const base = SITE_URL.replace(/\/$/, "");
  const personId = `${base}/#person`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${base}/#profilepage`,
        url: `${base}/`,
        name: SITE_NAME,
        inLanguage: "de-CH",
        isPartOf: { "@id": `${base}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        url: `${base}/`,
        image: `${base}${c.portrait.src}`,
        description: HOME_DESCRIPTION,
        worksFor: {
          "@type": "Organization",
          // Registered company name, as in the imprint.
          name: "The Luka Dosen Labs",
        },
        sameAs: ["https://www.linkedin.com/in/lukadosen"],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: SITE_NAME,
        url: `${base}/`,
        inLanguage: "de-CH",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
