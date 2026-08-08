/** @type {import('next').NextConfig} */
const nextConfig = {
  // ── Compresión ────────────────────────────────────────────────────────────
  // Activa gzip/brotli en las respuestas HTTP → archivos más pequeños → carga más rápida
  compress: true,

  // ── Imágenes remotas ───────────────────────────────────────────────────────
  // Permite optimizar las imágenes editoriales alojadas en Cloudinary.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dymlssv1x/image/upload/**',
      },
    ],
  },

  // ── Headers HTTP ─────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        // Aplica a todas las rutas
        source: '/(.*)',
        headers: [
          // Evita que el navegador "adivine" el tipo de archivo (seguridad)
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Evita que tu web se incruste en iframes de otros sitios (seguridad)
          { key: 'X-Frame-Options', value: 'DENY' },
          // Activa protección XSS en navegadores viejos
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          // Fuerza HTTPS por 1 año (solo activo en producción)
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          // Controla qué información de referrer se envía al navegar entre páginas
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Desactiva el acceso a cámara/micrófono/geolocalización (no los necesitamos)
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Assets estáticos de Next.js (_next/static): JS, CSS, fuentes
        // Estos tienen hash en el nombre, así que son seguros de cachear para siempre
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            // immutable = el navegador NUNCA vuelve a pedirlo durante 1 año
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Imágenes y archivos de la carpeta /public
        source: '/(.*\\.(?:ico|png|jpg|jpeg|gif|webp|svg|woff|woff2))',
        headers: [
          {
            key: 'Cache-Control',
            // stale-while-revalidate: sirve la versión cacheada mientras descarga la nueva
            value: 'public, max-age=86400, stale-while-revalidate=604800',
            //                         ↑ 1 día          ↑ revalida en background por 7 días
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
