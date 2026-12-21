import { defineConfig } from 'tinacms';

// Access Node environment variables safely without requiring @types/node in client TS checks.
const env = (
  globalThis as unknown as {
    process?: { env?: Record<string, string | undefined> };
  }
).process?.env;

const branch =
  env?.GITHUB_BRANCH ||
  env?.GITHUB_REF_NAME ||
  env?.CF_PAGES_BRANCH ||
  env?.WORKERS_CI_BRANCH ||
  env?.HEAD ||
  'main';

export default defineConfig({
  branch,
  // Populated when connecting TinaCloud (leave unset during local-only development).
  clientId: env?.PUBLIC_TINA_CLIENT_ID ?? null,
  token: env?.TINA_TOKEN ?? null,

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },

  media: {
    tina: {
      mediaRoot: 'uploads',
      publicFolder: 'public',
    },
  },

  schema: {
    collections: [
      {
        name: 'post',
        label: 'Technical Articles',
        path: 'src/content/posts',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'string',
            name: 'description',
            label: 'Summary',
            required: true,
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'datetime',
            name: 'pubDate',
            label: 'Published Date',
            required: true,
          },
          {
            type: 'datetime',
            name: 'updatedDate',
            label: 'Updated Date',
          },
          {
            type: 'string',
            name: 'category',
            label: 'Category',
            required: true,
            options: [
              'Cloud & Infrastructure',
              'Web Architecture',
              'Systems & Tooling',
              'Engineering Notes',
            ],
          },
          {
            type: 'string',
            name: 'lang',
            label: 'Language Code',
            options: [
              { value: 'en', label: 'English (en)' },
              { value: 'hi-Latn', label: 'Hinglish (hi-Latn)' },
              { value: 'hi', label: 'हिन्दी / Hindi (hi)' },
              { value: 'la', label: 'Latina / Latin (la)' },
              { value: 'sa', label: 'संस्कृतम् / Sanskrit (sa)' },
              { value: 'grc', label: 'Ancient Greek (grc)' },
              { value: 'bn', label: 'বাংলা / Bengali (bn)' },
              { value: 'mr', label: 'मराठी / Marathi (mr)' },
              { value: 'ta', label: 'தமிழ் / Tamil (ta)' },
              { value: 'te', label: 'తెలుగు / Telugu (te)' },
              { value: 'gu', label: 'ગુજરાતી / Gujarati (gu)' },
              { value: 'ur', label: 'اردو / Urdu (ur)' },
              { value: 'es', label: 'Español / Spanish (es)' },
              { value: 'fr', label: 'Français / French (fr)' },
              { value: 'de', label: 'Deutsch / German (de)' },
              { value: 'pt', label: 'Português / Portuguese (pt)' },
              { value: 'it', label: 'Italiano / Italian (it)' },
              { value: 'nl', label: 'Nederlands / Dutch (nl)' },
              { value: 'pl', label: 'Polski / Polish (pl)' },
              { value: 'ru', label: 'Русский / Russian (ru)' },
              { value: 'uk', label: 'Українська / Ukrainian (uk)' },
              { value: 'ar', label: 'العربية / Arabic (ar)' },
              { value: 'fa', label: 'فارسی / Persian (fa)' },
              { value: 'tr', label: 'Türkçe / Turkish (tr)' },
              { value: 'ja', label: '日本語 / Japanese (ja)' },
              { value: 'ko', label: '한국어 / Korean (ko)' },
              { value: 'zh-Hans', label: '简体中文 / Chinese (zh-Hans)' },
              { value: 'id', label: 'Bahasa Indonesia (id)' },
              { value: 'vi', label: 'Tiếng Việt / Vietnamese (vi)' },
              { value: 'sw', label: 'Kiswahili / Swahili (sw)' },
            ],
          },
          {
            type: 'string',
            name: 'translationKey',
            label: 'Translation Key',
            description:
              'Shared identifier linking an article and its manual translations.',
          },
          {
            type: 'string',
            name: 'tags',
            label: 'Tags',
            list: true,
          },
          {
            type: 'string',
            name: 'author',
            label: 'Author',
          },
          {
            type: 'string',
            name: 'readingTime',
            label: 'Reading Time',
          },
          {
            type: 'boolean',
            name: 'featured',
            label: 'Featured on Homepage',
          },
          {
            type: 'boolean',
            name: 'draft',
            label: 'Draft',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Article Body',
            isBody: true,
          },
        ],
      },
    ],
  },
});
