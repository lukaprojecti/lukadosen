import type { LandingIcon } from "@/lib/landingContent";

// Lucide icons (ISC licence), inlined so the page ships no icon library.
// CD 2027: 16 px, stroke 1.5, round caps, colour from the text (currentColor).
const svgProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Icon({ name }: { name: LandingIcon | "arrow-left" }) {
  switch (name) {
    case "house":
      return (
        <svg {...svgProps}>
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...svgProps}>
          {/* "in" drawn with single strokes, like the other icons (not Lucide's outline). */}
          <path d="M5 10v10" />
          <path d="M5 5h.01" />
          <path d="M11 20v-10" />
          <path d="M11 14.5a4.5 4.5 0 0 1 9 0V20" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...svgProps}>
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg {...svgProps}>
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
      );
    case "arrow-left":
      return (
        <svg {...svgProps}>
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
      );
  }
}
