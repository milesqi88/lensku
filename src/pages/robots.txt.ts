import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# Lensku robots.txt
User-agent: *
Allow: /

# Search & AI Answer Engine Crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Applebot
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
# AI-readable documentation index: ${SITE_ORIGIN}/llms.txt
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
