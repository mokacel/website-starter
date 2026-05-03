# website-starter

Client website boilerplate. Nuxt 4 + Nuxt UI + Nuxt Content + Tailwind 4.

## Stack

| | |
|---|---|
| Framework | Nuxt 4 |
| UI | Nuxt UI v4 |
| Content | Nuxt Content v3 (markdown + YAML) |
| Styling | Tailwind CSS 4 |
| Animations | motion-v |
| SEO | nuxt-og-image |

## To rebrand a new client site

**1. Colors + fonts** — `app/assets/css/main.css`
Edit the `@theme static` block. Replace the `--color-primary-*` scale and `--font-*` variables. Update the Google Fonts URL in `nuxt.config.ts` to match.

**2. Site metadata** — `app/brand.config.ts`
Set name, tagline, description, contact info, social links, and nav.

**3. Content** — `content/`
- `index.yml` — homepage title and SEO
- `work/*.md` — project case studies
- `blog/*.md` — blog posts (set `published: true` to show)
- `pages/*.md` — standalone pages (about, services, etc.)

**4. Images** — `public/`
Drop images here. Reference them as `/filename.jpg` in content frontmatter.

## Pages

| Route | File | Purpose |
|---|---|---|
| `/` | `pages/index.vue` | Homepage |
| `/work` | `pages/work/index.vue` | Project index |
| `/work/[slug]` | `pages/work/[...slug].vue` | Project detail |
| `/blog` | `pages/blog/index.vue` | Blog index |
| `/blog/[slug]` | `pages/blog/[...slug].vue` | Blog post |
| `/[slug]` | `pages/[...slug].vue` | Flexible landing pages |

## Components

| Component | Purpose |
|---|---|
| `SectionHero` | Homepage hero with title, subtitle, CTA buttons |
| `SectionServices` | Grid of service/feature cards |
| `SectionTestimonials` | Quote grid |
| `SectionContact` | Contact form + email |
| `CardWork` | Project card for grids |
| `CardBlog` | Blog post card |
| `AppHeader` | Sticky nav with mobile drawer |
| `AppFooter` | Footer with nav, contact, socials |

## Dev

```bash
pnpm install
pnpm dev
```
