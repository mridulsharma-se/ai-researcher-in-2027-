export const toolkit = [
  {
    title: 'Paper reading checklist',
    intro: 'Bring this to the first reading. Stop once you know which claim you want to investigate.',
    body: `# Paper / authors / link
- [ ] State the central question in one sentence.
- [ ] Name the strongest baseline and what it controls.
- [ ] Find the figure or table behind the main claim.
- [ ] Label each axis, unit and uncertainty interval.
- [ ] Trace a single example through the method.
- [ ] Identify one assumption and one potential confound.
- [ ] Write the smallest test that could change your mind.`,
  },
  {
    title: 'Experiment plan',
    intro:
      'Write this before training. A stopping rule prevents a lucky run from deciding the conclusion.',
    body: `# Experiment ID and date
Question:
Prediction and reason:
Result that would change my mind:
Baseline and treatment:
Only variable I will change:
Data version, split and exclusions:
Fixed seeds and paired runs:
Primary metric, direction and minimum useful difference:
Compute budget and stopping rule:
Sanity check before the full run:
What I will do if the result is inconclusive:`,
  },
  {
    title: 'Research notebook',
    intro: 'Use one entry per run, including the ones that fail.',
    body: `# Date / run ID / owner
Goal:
Code revision and working directory:
Environment, device and seed:
Command and config:
Data snapshot:
Expected behavior:
Actual results, units and elapsed time:
Artifacts and log paths:
Unexpected observations:
Possible explanation:
Single next test:`,
  },
  {
    title: 'Ablation study',
    intro:
      'Estimate the contribution of one design choice while keeping the rest of the training procedure fixed.',
    body: `# Component under test
Proposed mechanism:
Matched conditions:
Metric and preferred direction:

| Variant | Seed 1 | Seed 2 | Seed 3 | Mean | Cost |
| --- | --- | --- | --- | --- | --- |
| Full method | | | | | |
| Without component | | | | | |
| Matched control | | | | | |

Paired differences (full minus ablated):
Which seeds disagree?
What else changed when the component was removed?`,
  },
  {
    title: 'Paper reproduction checklist',
    intro: 'Define the scope of a reproduction before comparing your result with a published number.',
    body: `# Target claim, figure and citation
- [ ] Record reported metric, split and scale.
- [ ] Check dataset and model licenses.
- [ ] Document substitutions for data, model and compute.
- [ ] Pin dependencies, code version and random seeds.
- [ ] Run a tiny batch and inspect intermediate shapes.
- [ ] Match metric definitions and baseline tuning budget.
- [ ] Save every run, including divergences.
- [ ] Report uncertainty and the gap from the reference.
- [ ] Rerun from a clean environment.`,
  },
  {
    title: 'Research report',
    intro: 'Write the result with its conditions and make the evidence easy to find.',
    body: `# Title, authors and revision
## Abstract
Question, method, measured effect with units, key caveat.
## Context
Closest work and the specific claim tested.
## Methods
Data provenance, splits, models, baselines, budget and seeds.
## Results
Primary comparison, per-run values, variability and cost.
## Error analysis
Two failures and a test of one possible explanation.
## Limitations and ethics
Scope, affected groups, privacy, licenses and uncertainty.
## Reproduction
Commit, install command, run command and expected outputs.
## References
Authors, titles, dates and primary links.`,
  },
  {
    title: 'GitHub repository structure',
    intro: 'Keep the smallest reproducible run separate from full training artifacts.',
    body: `# Suggested files
README.md             Question, result and quick start
LICENSE               Terms for your code
requirements.txt      Pinned dependencies
configs/smoke.yaml    Tiny example
configs/full.yaml     Reported run
data/README.md        Source, terms and split procedure
src/data.py           Deterministic preprocessing
src/train.py          Training entry point
src/evaluate.py       Metrics on saved predictions
tests/test_shapes.py  Shape and loss checks
results/metrics.csv   One row per seed and variant
report.md             Figures, limitations and citations
.gitignore            Exclude secrets, raw data and large weights`,
  },
  {
    title: 'Literature review workflow',
    intro: 'Track disagreements between papers instead of collecting unread tabs.',
    body: `# Narrow question and date range
1. Record the search phrases, sources and search date.
2. Choose one relevant paper and follow its references.
3. Look for later work that tests the same claim.
4. Log why each paper qualifies or was excluded.
5. Group by comparison, dataset and metric.
6. Identify incompatible assumptions and missing controls.
7. Write one unresolved question and a feasible test.

| Citation | Claim | Dataset | Baseline | Evidence | Caveat |
| --- | --- | --- | --- | --- | --- |`,
  },
  {
    title: 'Research portfolio checklist',
    intro: 'Give a reader everything they need to judge one result in five minutes.',
    body: `# Portfolio review
- [ ] Pick three studies with different research questions.
- [ ] Lead each entry with a concrete finding and a figure.
- [ ] Identify your contribution and credit prior work.
- [ ] Link the paper, report, code revision and example output.
- [ ] Provide a low-compute reproduction command.
- [ ] Include negative results and one remaining uncertainty.
- [ ] Remove secrets, private records and restricted artifacts.
- [ ] Test links and setup from a clean checkout.
- [ ] Ask a peer to reproduce one result and log corrections.`,
  },
]
