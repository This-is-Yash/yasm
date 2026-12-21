import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface CategoryMeta {
  name: PostEntry['data']['category'];
  slug: string;
  description: string;
}

export interface LanguageMeta {
  code: string;
  label: string;
  nativeLabel: string;
  locale: string;
  dir: 'ltr' | 'rtl';
}

export const DEFAULT_LANGUAGE = 'en';

/**
 * Extensible BCP-47 / ISO-639 registry covering historic, regional, and
 * daily spoken languages worldwide. Only languages with actual Markdown
 * translations for a given article are rendered in that article's dropdown.
 */
export const LANGUAGE_META: Record<string, LanguageMeta> = {
  // Primary & Hinglish
  en: { code: 'en', label: 'English', nativeLabel: 'English', locale: 'en-US', dir: 'ltr' },
  'hi-Latn': { code: 'hi-Latn', label: 'Hinglish', nativeLabel: 'Hinglish', locale: 'en-IN', dir: 'ltr' },

  // Historic & Classical
  la: { code: 'la', label: 'Latin', nativeLabel: 'Latina', locale: 'la', dir: 'ltr' },
  sa: { code: 'sa', label: 'Sanskrit', nativeLabel: 'संस्कृतम्', locale: 'sa-IN', dir: 'ltr' },
  grc: { code: 'grc', label: 'Ancient Greek', nativeLabel: 'Ἀρχαία Ἑλληνική', locale: 'el-GR', dir: 'ltr' },
  ang: { code: 'ang', label: 'Old English', nativeLabel: 'Ænglisc', locale: 'en-GB', dir: 'ltr' },
  lzh: { code: 'lzh', label: 'Classical Chinese', nativeLabel: '文言', locale: 'zh-Hant', dir: 'ltr' },
  cu: { code: 'cu', label: 'Church Slavonic', nativeLabel: 'Словѣньскъ', locale: 'ru-RU', dir: 'ltr' },

  // South Asian Languages
  hi: { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', locale: 'hi-IN', dir: 'ltr' },
  bn: { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', locale: 'bn-IN', dir: 'ltr' },
  mr: { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', locale: 'mr-IN', dir: 'ltr' },
  ta: { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', locale: 'ta-IN', dir: 'ltr' },
  te: { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', locale: 'te-IN', dir: 'ltr' },
  gu: { code: 'gu', label: 'Gujarati', nativeLabel: 'ગુજરાતી', locale: 'gu-IN', dir: 'ltr' },
  kn: { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', locale: 'kn-IN', dir: 'ltr' },
  ml: { code: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം', locale: 'ml-IN', dir: 'ltr' },
  pa: { code: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ', locale: 'pa-IN', dir: 'ltr' },
  or: { code: 'or', label: 'Odia', nativeLabel: 'ଓଡ଼ିଆ', locale: 'or-IN', dir: 'ltr' },
  as: { code: 'as', label: 'Assamese', nativeLabel: 'অসমীয়া', locale: 'as-IN', dir: 'ltr' },
  ur: { code: 'ur', label: 'Urdu', nativeLabel: 'اردو', locale: 'ur-PK', dir: 'rtl' },
  ne: { code: 'ne', label: 'Nepali', nativeLabel: 'नेपाली', locale: 'ne-NP', dir: 'ltr' },
  si: { code: 'si', label: 'Sinhala', nativeLabel: 'සිංහල', locale: 'si-LK', dir: 'ltr' },

  // European Languages
  es: { code: 'es', label: 'Spanish', nativeLabel: 'Español', locale: 'es-ES', dir: 'ltr' },
  fr: { code: 'fr', label: 'French', nativeLabel: 'Français', locale: 'fr-FR', dir: 'ltr' },
  de: { code: 'de', label: 'German', nativeLabel: 'Deutsch', locale: 'de-DE', dir: 'ltr' },
  pt: { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', locale: 'pt-PT', dir: 'ltr' },
  it: { code: 'it', label: 'Italian', nativeLabel: 'Italiano', locale: 'it-IT', dir: 'ltr' },
  nl: { code: 'nl', label: 'Dutch', nativeLabel: 'Nederlands', locale: 'nl-NL', dir: 'ltr' },
  pl: { code: 'pl', label: 'Polish', nativeLabel: 'Polski', locale: 'pl-PL', dir: 'ltr' },
  ru: { code: 'ru', label: 'Russian', nativeLabel: 'Русский', locale: 'ru-RU', dir: 'ltr' },
  uk: { code: 'uk', label: 'Ukrainian', nativeLabel: 'Українська', locale: 'uk-UA', dir: 'ltr' },
  sv: { code: 'sv', label: 'Swedish', nativeLabel: 'Svenska', locale: 'sv-SE', dir: 'ltr' },
  no: { code: 'no', label: 'Norwegian', nativeLabel: 'Norsk', locale: 'nb-NO', dir: 'ltr' },
  da: { code: 'da', label: 'Danish', nativeLabel: 'Dansk', locale: 'da-DK', dir: 'ltr' },
  fi: { code: 'fi', label: 'Finnish', nativeLabel: 'Suomi', locale: 'fi-FI', dir: 'ltr' },
  el: { code: 'el', label: 'Greek', nativeLabel: 'Ελληνικά', locale: 'el-GR', dir: 'ltr' },
  cs: { code: 'cs', label: 'Czech', nativeLabel: 'Čeština', locale: 'cs-CZ', dir: 'ltr' },
  ro: { code: 'ro', label: 'Romanian', nativeLabel: 'Română', locale: 'ro-RO', dir: 'ltr' },
  hu: { code: 'hu', label: 'Hungarian', nativeLabel: 'Magyar', locale: 'hu-HU', dir: 'ltr' },
  ga: { code: 'ga', label: 'Irish', nativeLabel: 'Gaeilge', locale: 'ga-IE', dir: 'ltr' },
  cy: { code: 'cy', label: 'Welsh', nativeLabel: 'Cymraeg', locale: 'cy-GB', dir: 'ltr' },

  // Middle Eastern & Central Asian Languages
  ar: { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', locale: 'ar-SA', dir: 'rtl' },
  fa: { code: 'fa', label: 'Persian', nativeLabel: 'فارسی', locale: 'fa-IR', dir: 'rtl' },
  he: { code: 'he', label: 'Hebrew', nativeLabel: 'עברית', locale: 'he-IL', dir: 'rtl' },
  tr: { code: 'tr', label: 'Turkish', nativeLabel: 'Türkçe', locale: 'tr-TR', dir: 'ltr' },
  kk: { code: 'kk', label: 'Kazakh', nativeLabel: 'Қазақша', locale: 'kk-KZ', dir: 'ltr' },
  uz: { code: 'uz', label: 'Uzbek', nativeLabel: 'Oʻzbekcha', locale: 'uz-UZ', dir: 'ltr' },

  // East & Southeast Asian Languages
  'zh-Hans': { code: 'zh-Hans', label: 'Chinese (Simplified)', nativeLabel: '简体中文', locale: 'zh-CN', dir: 'ltr' },
  'zh-Hant': { code: 'zh-Hant', label: 'Chinese (Traditional)', nativeLabel: '繁體中文', locale: 'zh-TW', dir: 'ltr' },
  ja: { code: 'ja', label: 'Japanese', nativeLabel: '日本語', locale: 'ja-JP', dir: 'ltr' },
  ko: { code: 'ko', label: 'Korean', nativeLabel: '한국어', locale: 'ko-KR', dir: 'ltr' },
  id: { code: 'id', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia', locale: 'id-ID', dir: 'ltr' },
  ms: { code: 'ms', label: 'Malay', nativeLabel: 'Bahasa Melayu', locale: 'ms-MY', dir: 'ltr' },
  vi: { code: 'vi', label: 'Vietnamese', nativeLabel: 'Tiếng Việt', locale: 'vi-VN', dir: 'ltr' },
  th: { code: 'th', label: 'Thai', nativeLabel: 'ไทย', locale: 'th-TH', dir: 'ltr' },
  tl: { code: 'tl', label: 'Tagalog', nativeLabel: 'Tagalog', locale: 'tl-PH', dir: 'ltr' },
  my: { code: 'my', label: 'Burmese', nativeLabel: 'မြန်မာဘာသာ', locale: 'my-MM', dir: 'ltr' },

  // African & Americas Languages
  sw: { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili', locale: 'sw-KE', dir: 'ltr' },
  am: { code: 'am', label: 'Amharic', nativeLabel: 'አማርኛ', locale: 'am-ET', dir: 'ltr' },
  ha: { code: 'ha', label: 'Hausa', nativeLabel: 'Hausa', locale: 'ha-NG', dir: 'ltr' },
  yo: { code: 'yo', label: 'Yoruba', nativeLabel: 'Yorùbá', locale: 'yo-NG', dir: 'ltr' },
  zu: { code: 'zu', label: 'Zulu', nativeLabel: 'isiZulu', locale: 'zu-ZA', dir: 'ltr' },
  af: { code: 'af', label: 'Afrikaans', nativeLabel: 'Afrikaans', locale: 'af-ZA', dir: 'ltr' },
  qu: { code: 'qu', label: 'Quechua', nativeLabel: 'Runasimi', locale: 'qu-PE', dir: 'ltr' },
  eo: { code: 'eo', label: 'Esperanto', nativeLabel: 'Esperanto', locale: 'eo', dir: 'ltr' },
};

export const CATEGORY_META: CategoryMeta[] = [
  {
    name: 'Cloud & Infrastructure',
    slug: 'cloud-infrastructure',
    description:
      'Edge runtimes, Cloudflare Workers, serverless patterns, and zero-cost hosting architectures.',
  },
  {
    name: 'Web Architecture',
    slug: 'web-architecture',
    description:
      'Astro Islands, strict TypeScript modeling, semantic HTML, and low-JS frontend performance.',
  },
  {
    name: 'Systems & Tooling',
    slug: 'systems-tooling',
    description:
      'Reproducible developer setups, Git workflows, build pipelines, and cross-platform CLI habits.',
  },
  {
    name: 'Engineering Notes',
    slug: 'engineering-notes',
    description:
      'Design trade-offs, debugging postmortems, and mental models from building software in public.',
  },
];

const CATEGORY_BY_NAME = new Map(CATEGORY_META.map((cat) => [cat.name, cat]));
const CATEGORY_BY_SLUG = new Map(CATEGORY_META.map((cat) => [cat.slug, cat]));

export function getLanguageMeta(code = DEFAULT_LANGUAGE): LanguageMeta {
  return (
    LANGUAGE_META[code] ?? {
      code,
      label: code.toUpperCase(),
      nativeLabel: code.toUpperCase(),
      locale: 'en-US',
      dir: 'ltr',
    }
  );
}

export function formatLanguageOption(meta: LanguageMeta): string {
  return meta.nativeLabel === meta.label
    ? meta.label
    : `${meta.nativeLabel} (${meta.label})`;
}

export function getCategorySlug(name: string): string {
  return (
    CATEGORY_BY_NAME.get(name as CategoryMeta['name'])?.slug ??
    'engineering-notes'
  );
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORY_BY_SLUG.get(slug);
}

export function getTranslationKey(post: PostEntry): string {
  return post.data.translationKey?.trim() || post.id;
}

export function getArticleHref(post: PostEntry): string {
  return `/articles/${post.id}`;
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

/**
 * Returns one canonical entry per article translation group (preferring the
 * default language when available) for homepage and archive listings.
 */
export function getPrimaryPosts(allPosts: PostEntry[]): PostEntry[] {
  const groups = new Map<string, PostEntry[]>();
  for (const post of allPosts) {
    const key = getTranslationKey(post);
    const list = groups.get(key) ?? [];
    list.push(post);
    groups.set(key, list);
  }

  const primaries: PostEntry[] = [];
  for (const group of groups.values()) {
    const preferred =
      group.find((p) => p.data.lang === DEFAULT_LANGUAGE) ?? group[0];
    if (preferred) primaries.push(preferred);
  }

  return primaries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

const LANGUAGE_ORDER = new Map([
  ['en', 0],
  ['hi-Latn', 1],
  ['hi', 2],
  ['la', 3],
  ['sa', 4],
  ['grc', 5],
]);

export function getArticleTranslations(
  current: PostEntry,
  allPosts: PostEntry[]
): PostEntry[] {
  const key = getTranslationKey(current);
  return allPosts
    .filter((p) => getTranslationKey(p) === key)
    .sort((a, b) => {
      const orderA = LANGUAGE_ORDER.get(a.data.lang) ?? 99;
      const orderB = LANGUAGE_ORDER.get(b.data.lang) ?? 99;
      if (orderA !== orderB) return orderA - orderB;
      return getLanguageMeta(a.data.lang).label.localeCompare(
        getLanguageMeta(b.data.lang).label
      );
    });
}

export function getRelatedPosts(
  current: PostEntry,
  allPosts: PostEntry[],
  limit = 2
): PostEntry[] {
  const currentKey = getTranslationKey(current);
  const primaries = getPrimaryPosts(allPosts).filter(
    (p) => getTranslationKey(p) !== currentKey
  );

  const sameCategory = primaries.filter(
    (p) => p.data.category === current.data.category
  );
  const remaining = primaries.filter(
    (p) => p.data.category !== current.data.category
  );
  return [...sameCategory, ...remaining].slice(0, limit);
}

export function getAdjacentPosts(
  current: PostEntry,
  allPosts: PostEntry[]
): { prevPost: PostEntry | null; nextPost: PostEntry | null } {
  const primaries = getPrimaryPosts(allPosts);
  const currentKey = getTranslationKey(current);
  const index = primaries.findIndex((p) => getTranslationKey(p) === currentKey);
  if (index === -1) return { prevPost: null, nextPost: null };

  const resolveForLang = (entry: PostEntry | undefined): PostEntry | null => {
    if (!entry) return null;
    const key = getTranslationKey(entry);
    return (
      allPosts.find(
        (p) => getTranslationKey(p) === key && p.data.lang === current.data.lang
      ) ?? entry
    );
  };

  return {
    prevPost: resolveForLang(primaries[index + 1]),
    nextPost: resolveForLang(primaries[index - 1]),
  };
}

export function formatDate(date: Date, lang = DEFAULT_LANGUAGE): string {
  const meta = getLanguageMeta(lang);
  try {
    return new Intl.DateTimeFormat(meta.locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  }
}

export function estimateWordCount(markdown = ''): number {
  const trimmed = markdown.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getBaseUrl(site: URL | undefined, requestUrl: URL): string {
  const envSite = import.meta.env.PUBLIC_SITE_URL?.trim();
  if (site) return site.toString().replace(/\/$/, '');
  if (envSite) return envSite.replace(/\/$/, '');
  return requestUrl.origin.replace(/\/$/, '');
}

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
