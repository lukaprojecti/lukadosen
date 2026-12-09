import { HOME_DESCRIPTION, SITE_NAME } from "@/lib/seo";

// /llms.txt after llmstxt.org. Provisional: the wording follows the text
// session for the landing page (briefing CD 2027, section 12).
export const dynamic = "force-static";

const body = `# ${SITE_NAME}

> ${HOME_DESCRIPTION}

Vorläufige Fassung. Der Text wird mit der Überarbeitung der Startseite nachgeführt.

## Links

- [Projecti](https://projecti.ch): Projektentwicklung und Planung mit Projecti
- [LinkedIn](https://www.linkedin.com/in/lukadosen): Profil von Luka Došen
- [Call buchen](https://cal.com/luka-dosen/projecti): Termin für ein Gespräch mit Luka Došen
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
