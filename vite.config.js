import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Returns the site origin (plus any path) without a trailing slash, or '' when unset or not an http(s) URL. */
function normaliseSiteUrl(value) {
  const raw = (value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    return `${url.origin}${url.pathname}`.replace(/\/$/, '');
  } catch {
    return '';
  }
}

/**
 * Build-time site metadata. Nothing is invented: with no VITE_SITE_URL the canonical link, og:url and sitemap are
 * simply left out, and robots.txt contains no Sitemap line. With a URL they are generated for the production build.
 */
function siteMeta(siteUrl) {
  return {
    name: 'portfolio-site-meta',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const href = escapeXml(`${siteUrl}/`);
      return html.replace('</head>', `    <link rel="canonical" href="${href}" />\n    <meta property="og:url" content="${href}" />\n  </head>`);
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : []), ''].join('\n');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (siteUrl) {
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeXml(siteUrl)}/</loc></url>\n</urlset>\n`;
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), siteMeta(normaliseSiteUrl(env.VITE_SITE_URL))],
    build: {
      // The only chunks above this are the Spline runtime files. They are lazy-loaded and are
      // downloaded only when a scene URL is configured and the About section is near the viewport.
      chunkSizeWarningLimit: 1100,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  };
});
