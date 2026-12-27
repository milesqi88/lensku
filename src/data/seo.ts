import {
  GITHUB_URL,
  LOCALE_MAP,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_ORIGIN,
  absoluteUrl,
  localePath,
  type Locale,
} from './site';
import { DICT } from './i18n';
import { TOOLS, type ToolItem } from './tools';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.svg'),
    },
    sameAs: [GITHUB_URL],
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function homeJsonLd(locale: Locale) {
  const dict = DICT[locale];
  const lang = LOCALE_MAP[locale].htmlLang;
  const pageUrl = absoluteUrl(localePath(locale));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: SITE_NAME,
        description: dict.summary,
        inLanguage: lang,
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${dict.homeTitle} · ${SITE_NAME}`,
        description: dict.summary,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        primaryImageOfPage: absoluteUrl(OG_IMAGE_PATH),
      },
      {
        '@type': 'ItemList',
        name: dict.toolboxHeading,
        itemListElement: TOOLS.map((tool, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: tool.name,
          description: tool.copy[locale].desc,
          url: absoluteUrl(localePath(locale, tool.id)),
        })),
      },
    ],
  };
}

export function toolJsonLd(locale: Locale, tool: ToolItem) {
  const dict = DICT[locale];
  const copy = tool.copy[locale];
  const lang = LOCALE_MAP[locale].htmlLang;
  const url = absoluteUrl(localePath(locale, tool.id));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: tool.category,
        operatingSystem: tool.operatingSystem ?? 'Linux, macOS, Windows',
        ...(tool.versionLabel ? { softwareVersion: tool.versionLabel } : {}),
        ...(tool.repoUrl ? { codeRepository: tool.repoUrl } : {}),
        description: `${copy.desc} ${copy.detail}`,
        url,
        inLanguage: lang,
        author: { '@id': `${SITE_ORIGIN}/#organization` },
        license: absoluteUrl(localePath(locale, 'license')),
        softwareHelp: {
          '@type': 'CreativeWork',
          url: absoluteUrl(localePath(locale, tool.quickstartSlug ?? 'docs')),
        },
      },
      breadcrumbSchema([
        { name: SITE_NAME, path: localePath(locale) },
        { name: dict.navTools, path: `${localePath(locale)}#tools` },
        { name: tool.name, path: localePath(locale, tool.id) },
      ]),
    ],
  };
}

export function docsJsonLd(
  locale: Locale,
  title: string,
  description: string,
  slug = 'docs',
  extra?: {
    updatedAt?: string;
    video?: {
      name: string;
      description: string;
      thumbnailUrl: string;
      contentUrl?: string;
      embedUrl?: string;
      duration?: string;
      uploadDate?: string;
    };
  },
) {
  const dict = DICT[locale];
  const lang = LOCALE_MAP[locale].htmlLang;
  const url = absoluteUrl(localePath(locale, slug));
  const breadcrumbs: BreadcrumbItem[] = [
    { name: SITE_NAME, path: localePath(locale) },
    { name: dict.navDocs, path: localePath(locale, 'docs') },
  ];
  if (slug !== 'docs') {
    breadcrumbs.push({ name: title, path: localePath(locale, slug) });
  }
  const graph: Record<string, unknown>[] = [
    organizationNode(),
    {
      '@type': 'TechArticle',
      headline: title,
      description,
      url,
      inLanguage: lang,
      ...(extra?.updatedAt ? { dateModified: extra.updatedAt } : {}),
      author: { '@id': `${SITE_ORIGIN}/#organization` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    breadcrumbSchema(breadcrumbs),
  ];
  if (extra?.video) {
    graph.push({
      '@type': 'VideoObject',
      name: extra.video.name,
      description: extra.video.description,
      thumbnailUrl: extra.video.thumbnailUrl,
      ...(extra.video.contentUrl ? { contentUrl: extra.video.contentUrl } : {}),
      ...(extra.video.embedUrl ? { embedUrl: extra.video.embedUrl } : {}),
      ...(extra.video.duration ? { duration: extra.video.duration } : {}),
      ...(extra.video.uploadDate ? { uploadDate: extra.video.uploadDate } : {}),
      inLanguage: lang,
    });
  }
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function licenseJsonLd(locale: Locale) {
  const dict = DICT[locale];
  const lang = LOCALE_MAP[locale].htmlLang;
  const url = absoluteUrl(localePath(locale, 'license'));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'WebPage',
        name: `${dict.navLicense} · ${SITE_NAME}`,
        description: dict.licenseIntro,
        url,
        inLanguage: lang,
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      breadcrumbSchema([
        { name: SITE_NAME, path: localePath(locale) },
        { name: dict.navLicense, path: localePath(locale, 'license') },
      ]),
    ],
  };
}
