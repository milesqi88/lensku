import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './site';

export type DocEntry = CollectionEntry<'docs'>;

export function docSlugFromId(id: string): string {
  // Strip leading locale directory (e.g. "en/browser-profiles" -> "browser-profiles")
  return id.replace(/^(en|zh|ja)\//, '').replace(/\/index$/, '');
}

export async function getLocaleDocs(locale: Locale): Promise<DocEntry[]> {
  try {
    const allDocs = await getCollection('docs', (entry) => entry.data.locale === locale && !entry.data.draft);
    return allDocs.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
  } catch {
    return [];
  }
}

export async function getAllPublishedDocs(): Promise<DocEntry[]> {
  try {
    const allDocs = await getCollection('docs', (entry) => !entry.data.draft);
    return allDocs.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
  } catch {
    return [];
  }
}
