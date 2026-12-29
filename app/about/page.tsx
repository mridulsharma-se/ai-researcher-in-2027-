import { meta } from '@/data/meta'
import { site } from '@/data/site'
import Link from 'next/link'
export const metadata = meta(
  '/about',
  'About PaperLab',
  'How the free 2027 research curriculum works, how to adapt the projects and where your progress is stored.',
)
export default function About() {
  return (
    <article className="wrap page prose">
      <div className="eyebrow rule">About the project</div>
      <h1>About {site.name}</h1>
      <p className="lead">
        {site.tagline} A free, self-paced study plan curated by{' '}
        <a href={site.profile}>@{site.creator}</a>.
      </p>
      <h2>How to use a month</h2>
      <p>
        Spend week one reading the paper and choosing one claim. In week two, get a simple baseline
        running. Use week three for the comparison, then spend week four explaining what changed. Budget
        about 4–6 hours per week and adjust the dataset to fit your device.
      </p>
      <h2>What counts as finished?</h2>
      <p>
        Check off the paper, a sanity check, the project and a short report. Each of the 48 core tasks
        counts equally. The four <Link href="/roadmap/foundations">foundation modules</Link> and
        additional reading are optional and tracked separately. A negative result counts when you explain
        the test and its limits.
      </p>
      <h2>How the papers were chosen</h2>
      <p>
        Each paper introduces a technique you can examine at small scale. The projects use smaller
        datasets, fewer layers and simpler baselines than the original studies. A successful exercise
        demonstrates the mechanism. It cannot establish that the published results hold at the original
        scale.
      </p>
      <h2>Access and privacy</h2>
      <p>
        Reading is free for followers of @{site.creator}. PaperLab checks your follow status through X
        and keeps a signed access cookie for 12 hours. It discards your X token after the check. The{' '}
        <Link href="/resources">library</Link> points to public materials. A provider may charge for
        certificates, hosting or compute. Review dataset licenses before distributing data.
      </p>
      <p>
        Progress, bookmarks and your theme stay in your browser. You can export or reset study data on
        the <Link href="/roadmap">roadmap</Link>. Clearing site storage removes your local copy. Opening
        external links takes you to other sites with their own policies.
      </p>
      <h2>Corrections</h2>
      <p>
        Found a broken link or an issue in an experiment? Include the chapter, expected behavior and a
        small example on <a href={site.github + '/issues'}>GitHub</a>.
      </p>
    </article>
  )
}
