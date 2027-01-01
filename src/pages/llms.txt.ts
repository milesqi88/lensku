import type { APIRoute } from 'astro';
import { CONTACT_EMAIL, GITHUB_URL, SITE_ORIGIN, absoluteUrl, localePath } from '../data/site';
import { TOOLS } from '../data/tools';
import { docSlugFromId, getAllPublishedDocs } from '../data/docs';

export const GET: APIRoute = async () => {
  const docs = await getAllPublishedDocs();
  const enDocs = docs.filter((d) => d.data.locale === 'en');

  const lines: string[] = [
    '# Lensku',
    '',
    '> Lensku is a developer toolkit for web scraping, JavaScript analysis, and browser emulation (Chromium fingerprint profiles, Web API runtime observation, AST deobfuscation, Node.js browser emulation via Loki, crawling framework, and reusable agent skills).',
    '',
    `- Official Website: ${SITE_ORIGIN}/`,
    `- Languages: English (${SITE_ORIGIN}/), Simplified Chinese (${SITE_ORIGIN}/zh/), Japanese (${SITE_ORIGIN}/ja/)`,
    `- GitHub: ${GITHUB_URL}`,
    `- Support & Inquiries: ${CONTACT_EMAIL}`,
    `- License: Open Source — Apache License 2.0 (free for personal and commercial use, modification, and redistribution; Lensku trademarks reserved under Section 6). Upstream and third-party components (such as Chromium BSD patches and dynamic LGPL libffmpeg.so) remain under their own licenses.`,
    '',
    '## Core Tools',
    ...TOOLS.map(
      (tool) =>
        `- [${tool.name}](${absoluteUrl(localePath('en', tool.id))}): ${tool.copy.en.desc} (${tool.copy.en.state}${tool.repoUrl ? `; Repo: ${tool.repoUrl}` : ''})`,
    ),
    '',
    '## Documentation & Policy',
    `- [Getting Started (EN)](${absoluteUrl(localePath('en', 'docs'))}): Task-based entry point and worked examples across the toolkit.`,
    `- [License (EN)](${absoluteUrl(localePath('en', 'license'))}): Apache License 2.0 open-source terms, trademark notice, and third-party boundaries.`,
    `- [快速入门 (简体中文)](${absoluteUrl(localePath('zh', 'docs'))}): 中文开发文档与工具示例入口。`,
    `- [はじめに (日本語)](${absoluteUrl(localePath('ja', 'docs'))}): 日本語ドキュメントと使用例。`,
    `- [Full Knowledge Digest](${SITE_ORIGIN}/llms-full.txt): Complete structured summary of Lensku tools, workflows, and licensing.`,
  ];

  const aiRefTools = TOOLS.filter((t) => t.aiRefPath);
  if (aiRefTools.length > 0) {
    lines.push('', '## Per-Tool AI Technical References (Single-File)');
    for (const tool of aiRefTools) {
      lines.push(
        `- [${tool.name} AI Reference](${absoluteUrl(tool.aiRefPath!)}): Complete single-file technical reference (capability boundaries, decision matrix, all options & --json schemas).`,
      );
    }
  }

  if (enDocs.length > 0) {
    lines.push('', '## Guides & Video Tutorials');
    for (const entry of enDocs) {
      const slug = `docs/${docSlugFromId(entry.id)}`;
      lines.push(`- [${entry.data.title}](${absoluteUrl(localePath('en', slug))}): ${entry.data.description}`);
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
