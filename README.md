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

The app uses Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide and self-hosted fonts. It uses a read-only X lookup to check that visitors follow the creator. Progress and bookmarks stay in the browser. The lab visualizes small models. Running the monthly training projects requires a separate Python environment.

## Set up X verification

Visitors first see **Follow on X** and **Check follow**. Existing followers can go straight to the check. Opening X alone grants no access. The server checks the signed-in visitor’s relationship to the creator and returns them to their original page on success. Direct chapter links, the printable guide and the PDF use the same check.

1. In the [X Developer Console](https://console.x.com/), set up a confidential OAuth 2.0 Web App with read permissions. Register the exact callback URL, such as `https://your-domain.example/auth/x/callback` or `http://127.0.0.1:3000/auth/x/callback` for local use.
2. Configure the following variables on your host. For development, copy `.env.example` to `.env.local`. Never commit credentials or give them a `NEXT_PUBLIC_` prefix.
3. Check your [X API credits and limits](https://docs.x.com/x-api/getting-started/pricing) and review the [X Developer Policy](https://docs.x.com/developer-terms/policy), including the rules on incentivized engagement, before launching.

| Setting | Purpose |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | The exact origin of the registered callback, without its path. Use HTTPS in production. |
| NEXT_PUBLIC_CREATOR | X username without the @ sign. Defaults to Senpaisaysbye. |
| X_CLIENT_ID | OAuth 2.0 client ID from the Web App. |
| X_CLIENT_SECRET | Matching OAuth 2.0 client secret. |
| AUTH_SECRET | Independent random signing key. Generate it privately with `openssl rand -hex 32`. Rotating it expires existing sessions. |

The [OAuth flow](https://docs.x.com/fundamentals/authentication/oauth-2-0/user-access-token) uses PKCE and requests `tweet.read users.read follows.read`. It performs one [user lookup](https://docs.x.com/x-api/users/get-user-by-username) and requires `following` in the creator’s [connection_status](https://docs.x.com/x-api/fundamentals/data-dictionary). PaperLab discards the access token immediately after the lookup. It never posts or follows on the visitor’s behalf.

A signed HttpOnly cookie holds the check for 12 hours. A change in follow status takes effect at the next check. Missing configuration, denied permissions or X errors leave the guide locked. The gate covers the hosted site. A public repository still exposes its source files and any PDF checked into Git.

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

Playwright starts the built app on a loopback port. Set `CHROMIUM_PATH` to an installed Chromium executable if needed. Set `SNAPSHOTS=1` to capture layouts at 320, 390, 768, 1024 and 1440 pixels. Tests simulate the X API, exercise the follow screen and use a temporary local signing key for navigation, search, labs, backups and downloads. Live X verification requires a configured app and a separate account. They do not train the models or check third-party site uptime.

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
