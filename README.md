# YASM

**Learn. Build. Share.**

Personal technical publication by **Yash Pathak**, built for ₹0 starting cost on free tiers with Astro, TypeScript, TinaCMS, GitHub, Cloudflare Workers, Giscus, and Umami Cloud.

## Stack

- **Framework:** Astro 7 + TypeScript (`output: 'server'` with prerendered static pages & feeds)
- **Hosting Adapter:** `@astrojs/cloudflare` (Build Output v1 in `.cloudflare/output/v1/`)
- **Visual CMS:** TinaCMS (`tina/config.ts`, schema mirrored in `src/content.config.ts`)
- **Discussion:** Giscus via GitHub Discussions (gracefully inactive until configured)
- **Analytics:** Umami Cloud placeholder (loaded only when `PUBLIC_UMAMI_WEBSITE_ID` is set)

## Local Commands

```powershell
npm install
npm run dev
```

To verify types and the production Cloudflare Worker bundle locally:

```powershell
$env:ASTRO_TELEMETRY_DISABLED = "1"
npx astro sync
npm run build
```

## Multilingual Content Architecture

Articles live under `src/content/posts/` with shared `translationKey` and `lang` frontmatter fields (`en`, `hi-Latn`, `hi`, `la`, `sa`, `grc`, and 24 more world languages). Each article page includes a `<select>` language switcher linking between curated translations and scoped typography preferences (`Sans`, `Serif`, `Mono`).

## Phase 5: GitHub & Cloudflare Workers Free-Tier Deployment

`.github/workflows/deploy.yml` builds on every push to `main` and deploys to Cloudflare Workers once credentials are added. Until `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set, the workflow still validates `npx astro sync` and `npm run build` and skips the deploy step cleanly.

### Option A — Deploy via GitHub Actions

1. Push this repository to `https://github.com/This-is-Yash/yasm`:
   ```powershell
   git push -u origin main
   ```
2. In your Cloudflare Dashboard (Free Plan), copy your **Account ID** and create an **API Token** using the **Edit Cloudflare Workers** template.
3. In GitHub (`Settings -> Secrets and variables -> Actions -> Secrets`), add:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. Re-run the workflow or push a commit to deploy to `https://yasm-blog.<your-subdomain>.workers.dev`.

### Option B — Deploy via Cloudflare Workers Builds (Git Integration)

1. In Cloudflare Dashboard -> **Compute (Workers & Pages) -> Create -> Import a repository**, select `This-is-Yash/yasm`.
2. Set:
   - **Build command:** `npx astro build`
   - **Deploy command:** `npx --yes cf deploy --prebuilt`

## Phase 6: Free-Tier Cloud Services Activation (₹0)

Copy `.env.example` to `.env` for local testing, or configure these in GitHub **Variables / Secrets** (matching `.github/workflows/deploy.yml`) and trigger a rebuild:

1. **Canonical Site URL**
   - Variable: `PUBLIC_SITE_URL` = your live `https://yasm-blog.<your-subdomain>.workers.dev` URL (updates canonical links, `hreflang`, sitemap, RSS, and JSON Feed).
2. **Umami Cloud (Cookieless Analytics — Free Tier)**
   - Create a free website at [cloud.umami.is](https://cloud.umami.is).
   - Variable: `PUBLIC_UMAMI_WEBSITE_ID` (and optional `PUBLIC_UMAMI_SRC`).
3. **Giscus (Discussion — Free via GitHub Discussions)**
   - Enable **Discussions** in `This-is-Yash/yasm` settings and install the Giscus GitHub App.
   - Generate values at [giscus.app](https://giscus.app) and set Variables:
     - `PUBLIC_GISCUS_REPO` (`This-is-Yash/yasm`)
     - `PUBLIC_GISCUS_REPO_ID`
     - `PUBLIC_GISCUS_CATEGORY`
     - `PUBLIC_GISCUS_CATEGORY_ID`
4. **TinaCloud (Visual Rich-Text CMS — Free Tier)**
   - Connect `This-is-Yash/yasm` at [app.tina.io](https://app.tina.io).
   - Set Variable `PUBLIC_TINA_CLIENT_ID` and Secret `TINA_TOKEN`.
