import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL } from './src/data/site';
import { renderStructuredDataHtml } from './src/lib/structuredData';

const SITEMAP_LASTMOD = '2026-12-31';

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

/** Injects the site URL and data-built JSON-LD at build/dev time, and serves sitemap + robots from SITE_URL. */
function seoPlugin(): Plugin {
  const jsonLdHtml = renderStructuredDataHtml();
  return {
    name: 'phatcatz-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replaceAll('__SITE_URL__', SITE_URL)
          .replace('<!-- JSON_LD -->', jsonLdHtml);
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req as { url?: string }).url?.split('?')[0];
        if (pathname === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(sitemapXml);
          return;
        }
        if (pathname === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(robotsTxt);
          return;
        }
        next();
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt });
    },
  };
}

// Production policy: self-hosted scripts/styles, the host-injected Cloudflare Insights beacon, and the Google Maps embed.
const prodCsp = [
  "default-src 'self'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  'frame-src https://www.google.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

// Dev needs inline scripts for React Refresh, WebSockets for hot reload, and the host-injected Cloudflare Insights beacon.
const devCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' ws: wss: https://cloudflareinsights.com",
  'frame-src https://www.google.com',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const sharedHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
};

const productionHeaders = {
  ...sharedHeaders,
  'Content-Security-Policy': prodCsp,
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

export default defineConfig({
  plugins: [react(), seoPlugin()],
  server: {
    port: 3001,
    headers: {
      ...sharedHeaders,
      'Content-Security-Policy': devCsp,
    },
  },
  preview: {
    headers: productionHeaders,
  },
});
