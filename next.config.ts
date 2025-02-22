import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Permite que el build continúe incluso si hay errores de ESLint
    ignoreDuringBuilds: true,
  },
  /* Otras opciones de configuración */
};

export default nextConfig;
