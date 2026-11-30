import type { NextConfig } from "next";

// EXPORTAR=1 genera un sitio estático (out/) para GitHub Pages; Vercel sigue usando el modo normal.
const exportar = process.env.EXPORTAR === "1";

const nextConfig: NextConfig = exportar
  ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
  : {
      async redirects() {
        return [
          { source: "/servicios/grabacion-de-video", destination: "/servicios/creacion-audiovisual", permanent: true },
          { source: "/registro-de-marca", destination: "/", permanent: true },
        ];
      },
    };

export default nextConfig;
