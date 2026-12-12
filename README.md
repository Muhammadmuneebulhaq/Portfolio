# Muhammad Muneeb Ul Haq — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Motion · Lucide. Every page is statically prerendered; there is no backend.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

Requires Node 20.9 or newer.

## Edit content (all in `src/data/`)

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, headline, intro, links, hero facts, About text, interests |
| `personal.ts` | Your own words: "How I Approach Problems", project motivation, lessons, agent evaluation |
| `whyHireMe.ts` | The "Why Hire Me?" slides and autoplay settings |
| `projects.ts` | Project cards and case studies |
| `experience.ts` | Roles and education |
| `skills.ts`, `research.ts` | Technical expertise and research interests |

Text starting with `[PLACEHOLDER` is shown with a dashed outline so it is easy to find:

```bash
grep -rn "\[PLACEHOLDER" src/data
```

## Why Hire Me slides

Edit the `slides` array in `src/data/whyHireMe.ts`. Add, delete or reorder entries; each needs a unique `id`.

- `heading`, `description`: text
- `supportingPoints`: list of strings (`[]` hides the list)
- `visualType`: `orbit`, `layers`, `graph`, `wave` or `grid`

Autoplay is off. To enable it set `slideshowConfig.autoplay` to `true`. It pauses on hover and focus, has a pause button, and never runs for visitors who prefer reduced motion.

## Add a project

1. In `src/data/projects.ts`, add the slug to `ProjectSlug` and an object to `projects`.
2. Create `src/app/projects/<slug>/page.tsx` by copying an existing one and changing the slug.
3. Add an architecture diagram in `src/components/projects/diagrams.tsx` and a card drawing in `project-visual.tsx`.
4. Add its motivation and lessons to `src/data/personal.ts`.

The sitemap and related-project links update automatically. The homepage lists every entry in `projects`; to keep three there, slice the list in `src/app/page.tsx`.

## Add or replace the CV

Save it as `public/Muneeb_Ul_Haq.pdf`, commit, and redeploy. Until the file exists, the Download CV buttons lead to a "request a copy" note on the Contact page. The check happens at build time, so restart `npm run dev` after adding it.

The PDF is public once deployed (and visible in the repository), including any phone number or address in it.

## Deploy to Vercel

1. Push this project to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: **Next.js**. Keep the default build settings. Deploy.

Canonical URLs, the sitemap and social previews use Vercel's production domain automatically. If you use a custom domain, you can set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and redeploy.
