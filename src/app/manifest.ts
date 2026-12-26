import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AVIS STUDIO — Photo Studio & Wedding Photography in Tiruppur",
    short_name: "AVIS STUDIO",
    description:
      "Photo studio on 60 Feet Road, Kumar Nagar, Tiruppur for wedding photography, candid films, passport photos, photo framing, editing, commercial garment shoots & HD albums across Tamil Nadu.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1e1e1d",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
