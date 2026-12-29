# PaperLab · AI Research From Zero

[Read the 2027 guidebook](public/paperlab-2027.pdf) · [Download the cover](public/cover.webp) · [Curated by @Senpaisaysbye](https://x.com/Senpaisaysbye)

![AI Research From Zero, 12 papers, 12 projects and 12 months](public/social.jpg)

A free, self-paced introduction to AI research. Each month pairs an original paper with a small, controlled experiment. Learners can start with four optional foundations or open any month directly.

## What you can do

- Change the shape of a neural network, tune gradient descent on a quadratic and explore softmax temperature in a toy attention model.
- Work through 12 papers and projects, from Adam and image classifiers to LoRA and direct preference optimization.
- Search 42 public resources by topic, difficulty or format. Save readings, track recent work and mark papers complete.
- Copy or download nine Markdown templates and print the full guide with clickable citations.
- Export a versioned JSON backup from the roadmap, import it on another device or reset progress.

The app uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide and self-hosted fonts. It has no database, user accounts, paid APIs, social verification or analytics. The lab visualizes small models. Running the monthly training projects requires a separate Python environment.

## Local development

Use Node.js 24 and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). For a production run use `npm run build` and `npm start`.

## Configuration

Copy `.env.example` to `.env.local` for overrides. Public environment variables are included in the client bundle. Keep credentials out of them.

| Setting | Purpose |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Absolute production origin with https. Falls back to Vercel’s production host, then localhost for development. |
| NEXT_PUBLIC_CREATOR | X username without the @ sign. Defaults to Senpaisaysbye. |
| NEXT_PUBLIC_ANNOUNCEMENT | Optional X or Twitter post URL. The announcement link stays hidden until a valid URL is supplied. |
| NEXT_PUBLIC_EVENT_NAME and NEXT_PUBLIC_EVENT_DATE | Optional named event and future ISO 8601 timestamp with time zone. The countdown never locks the guide. |
| PAPERLAB_STATIC | Set to 1 to generate a static site in `out/` for a host that serves directory index files. Omit for a standard Next.js deployment. |

The optional post input validates the URL structure only. Following the creator and providing a URL are both optional. The profile illustration is a local raven avatar. Replace `public/creator.svg` or change the avatar setting for a different image.

## Deploy to Vercel

1. Import this GitHub repository as a new project in the [Vercel dashboard](https://vercel.com/new). Use the repository root, the Next.js framework preset and Node.js 24.
2. Keep the default output setting and use `npm run build`. Leave `PAPERLAB_STATIC` unset. Set the public origin if using a custom domain or if system environment variables are disabled.
3. Deploy and open a deep link such as `/roadmap/may`. Check the PDF download, the canonical URL, `/sitemap.xml` and the image at `/social.jpg`.
4. Set the announcement link when the launch post exists, then rebuild. A production deployment can be updated from the main branch.

See [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## Testing and guide generation

```sh
npx playwright install chromium
npm run lint
npm run build
npm run check
npm test
```

Playwright starts the built app on a loopback port. Set `CHROMIUM_PATH` to an installed Chromium executable if needed. Set `SNAPSHOTS=1` to capture layouts at 320, 390, 768, 1024 and 1440 pixels. The tests cover touch navigation, search, the interactive lab, onboarding, storage, backups, chapter links and downloads. They do not train the models or check third-party site uptime.

After changing content, build in standard Next.js mode and run `npm run guide`. The script starts a temporary server on port 3214, prints `/guide` with Chromium, then stops the server. Commit the refreshed `public/paperlab-2027.pdf` alongside the content update. The browser print layout remains available independently of the bundled PDF.

## Content and progress

- `data/site.ts` holds the edition, brand, public links and storage namespace.
- `data/foundations.ts` supplies the four preparatory tracks and 16 exercises.
- `data/papers.json` records the primary source titles, author lists, first publication or preprint years and original URLs.
- `data/projects.ts` holds the matching monthly teaching notes and assignments in calendar order.
- `data/resources.json` contains additional public materials. `data/index.ts` combines these with the papers and builds the task IDs, topics and stage navigation.
- `data/toolkit.ts` supplies the templates for both the website and PDF.

Each month has four equally weighted checks. The paper check and its corresponding library completion share an ID. Optional foundations have their own meter. Backups are scoped to a roadmap and validated against its known tasks. Keep IDs stable when editing a published edition. For a new roadmap, add a distinct content set and storage key, then reuse the chapter, resource and progress components.

## Scope and source checks

The 12 primary links and 30 supporting links were checked against public source pages on 29 December 2026. No unverified source is included in the directory. Free access covers the linked reading or code. Hosting, optional certificates and accelerator time may cost extra. External links can change. Please report corrections through [issues](https://github.com/mridulsharma-se/ai-researcher-in-2027-/issues).

The projects are scaled exercises. The guide makes no claim to reproduce published performance or to have run these training studies. Review licenses before redistributing models, corpora or derivatives.

## Artwork

The original raven cover is available in [portrait](public/portrait.jpg), [high resolution](public/cover.webp), [square](public/thumbnail.webp) and [X preview](public/social.jpg) formats. The UI takes its notebook cues from [simulations.run](https://simulations.run).
