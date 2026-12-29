# PaperLab · AI Research From Zero

[Download the cover](public/cover.webp) · [Curated by @Senpaisaysbye](https://x.com/Senpaisaysbye)

![AI Research From Zero, 12 papers, 12 projects and 12 months](public/social.jpg)

A free, self-paced introduction to AI research. Each month pairs an original paper with a small, controlled experiment. Learners can start with four optional foundations or open any month directly.

## What you can do

- Change the shape of a neural network, tune gradient descent on a quadratic and explore softmax temperature in a toy attention model.
- Work through 12 papers and projects, from Adam and image classifiers to LoRA and direct preference optimization.
- Search 42 public resources by topic, difficulty or format. Save readings, track recent work and mark papers complete.
- Copy or download nine Markdown templates and print the full guide with clickable citations.
- Export a versioned JSON backup from the roadmap, import it on another device or reset progress.

The app uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide and self-hosted fonts. Progress and bookmarks stay in the browser. The lab visualizes small models. Running the monthly training projects requires a separate Python environment.

## Follow and unlock

Visitors follow @Senpaisaysbye, paste an X post link and unlock the guide. PaperLab validates that the pasted URL points to an X post, then stores a signed 12-hour access cookie. It does not verify the follow or the post author. This is an honor-system gate and does not need an X API app or OAuth credentials.

Set `AUTH_SECRET` on the server to a private random value with at least 32 characters. Generate one with `openssl rand -hex 32`. For local development, copy `.env.example` to `.env.local`. Do not commit the secret. `NEXT_PUBLIC_SITE_URL` is only needed if you use a custom production domain.

The website protects direct chapter and PDF links too. The GitHub repository is public, so source files and the PDF committed to Git remain accessible there.

## Local development

Use Node.js 24 and npm. Set the variables above, then run the following commands.

```sh
npm ci
npm run dev -- -H 127.0.0.1
```

Open [127.0.0.1 on port 3000](http://127.0.0.1:3000). For a production run use `npm run build` and `npm start`.

## Deploy to Vercel

1. Import this GitHub repository in the [Vercel dashboard](https://vercel.com/new). Use the repository root, the Next.js framework preset and Node.js 24.
2. Keep the server deployment and default build command. Static hosting cannot enforce verification. Set the environment variables and deploy.
3. Test a direct link such as `/roadmap/may` in a private window. Check with a non-follower and a follower using the registered domain, then verify the PDF download.

## Testing and guide generation

```sh
npx playwright install chromium
npm run lint
npm run build
npm run check
npm test
```

Playwright starts the built app on a loopback port. Set `CHROMIUM_PATH` to an installed Chromium executable if needed. Set `SNAPSHOTS=1` to capture layouts at 320, 390, 768, 1024 and 1440 pixels. Tests check the honor-system unlock form, URL validation, signed access cookie, follow screen, protected links and responsive layouts. They do not train the models or check third-party site uptime.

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
