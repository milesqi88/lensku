export type Locale = 'en' | 'zh' | 'ja';

export interface LocaleConfig {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  label: string;
  basePath: string;
}

export const SITE_ORIGIN = 'https://lensku.com';
export const SITE_NAME = 'Lensku';
export const GITHUB_URL = 'https://github.com/milesqi88';
export const CONTACT_EMAIL = 'hi@milesqi.com';
export const OG_IMAGE_PATH = '/og-card.png';

export const LOCALES: readonly LocaleConfig[] = [
  {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    label: 'English',
    basePath: '/',
  },
  {
    code: 'zh',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
    label: '简体中文',
    basePath: '/zh/',
  },
  {
    code: 'ja',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    label: '日本語',
    basePath: '/ja/',
  },
] as const;

export const LOCALE_MAP: Record<Locale, LocaleConfig> = {
  en: LOCALES[0],
  zh: LOCALES[1],
  ja: LOCALES[2],
};

export function localePath(locale: Locale, slug = ''): string {
  const base = LOCALE_MAP[locale].basePath;
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return clean ? `${base}${clean}/` : base;
}

export function absoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_ORIGIN}${normalized}`;
}

export function resolveMediaUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  const base = (import.meta.env.PUBLIC_MEDIA_BASE_URL ?? '').replace(/\/+$/, '');
  const clean = src.replace(/^\/+/, '');
  return base ? `${base}/${clean}` : `/${clean}`;
}
