import type { APIRoute } from 'astro';
import { CONTACT_EMAIL, GITHUB_URL, LOCALES, SITE_ORIGIN, absoluteUrl, localePath } from '../data/site';
import { DICT } from '../data/i18n';
import { TOOLS } from '../data/tools';
import { docSlugFromId, getAllPublishedDocs } from '../data/docs';

export const GET: APIRoute = async () => {
  const docs = await getAllPublishedDocs();

  const lines: string[] = [
    '# Lensku — Full Documentation & Toolkit Digest',
    '',
    `Canonical Origin: ${SITE_ORIGIN}`,
    `GitHub Profile: ${GITHUB_URL}`,
    `Support Contact: ${CONTACT_EMAIL}`,
    'Supported Locales: en (/), zh-CN (/zh/), ja (/ja/)',
    '',
    '## Summary',
    DICT.en.summary,
    DICT.zh.summary,
    DICT.ja.summary,
    '',
    '## Tools & Planned Workflows',
  ];

  for (const tool of TOOLS) {
    lines.push(
      '',
      `### ${tool.name} (${tool.copy.en.sub})`,
      `- Status: ${tool.copy.en.state}`,
      ...(tool.repoUrl ? [`- Repository: ${tool.repoUrl}`] : []),
      ...(tool.aiRefPath ? [`- AI Single-File Reference: ${absoluteUrl(tool.aiRefPath)}`] : []),
      ...(tool.versionLabel ? [`- Version / Baseline: ${tool.versionLabel}`] : []),
      `- URLs: ${LOCALES.map((l) => `${l.hreflang}: ${absoluteUrl(localePath(l.code, tool.id))}`).join(' | ')}`,
      `- Overview (EN): ${tool.copy.en.desc} ${tool.copy.en.detail}`,
      `- Overview (ZH): ${tool.copy.zh.desc} ${tool.copy.zh.detail}`,
      `- Overview (JA): ${tool.copy.ja.desc} ${tool.copy.ja.detail}`,
      `- Example Workflow: ${tool.copy.en.head}`,
      ...tool.copy.en.steps.map((step, i) => `  ${i + 1}. ${step}`),
    );
  }

  lines.push('', '## Licensing Summary (Apache License 2.0 — Open Source)');
  lines.push(DICT.en.licenseIntro);
  for (const term of DICT.en.licenseTerms) {
    lines.push(`- **${term.heading}**: ${term.body}`);
  }

  if (docs.length > 0) {
    lines.push('', '## Published Guides & Video Tutorials');
    for (const entry of docs) {
      const slug = `docs/${docSlugFromId(entry.id)}`;
      lines.push(
        '',
        `### [${entry.data.locale}] ${entry.data.title}`,
        `- URL: ${absoluteUrl(localePath(entry.data.locale, slug))}`,
        `- Tool: ${entry.data.tool}`,
        `- Description: ${entry.data.description}`,
      );
      if (entry.data.video) {
        lines.push(`- Includes Video: ${entry.data.video.title || entry.data.title}`);
      }
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
