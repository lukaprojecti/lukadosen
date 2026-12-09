import type { MetadataRoute } from "next";

// Web app manifest (CD 2027, monogram «LD», tile 3: dark with mint).
// Colours are --neutral-900: the manifest format needs literal values.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luka Došen",
    short_name: "Luka Došen",
    start_url: "/",
    display: "browser",
    theme_color: "#101713",
    background_color: "#101713",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
