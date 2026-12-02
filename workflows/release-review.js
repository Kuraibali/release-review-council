export const meta = {
  name: 'review',
  description: 'Release Review Council: 18 specialist reviewers check a website release, 2 skeptics try to refute every finding, 1 lead gives the verdict',
  whenToUse: 'Before a website or web app release goes live: re-test, re-verify and challenge the changes from 21 angles',
  phases: [
    { title: 'Review', detail: '18 read-only specialist reviewers, one role each' },
    { title: 'Challenge', detail: '2 independent skeptics try to refute every finding' },
    { title: 'Verdict', detail: '1 lead: final call, completeness check and report' },
  ],
}

/*
 * Release Review Council
 * Copyright (c) 2026 Kuraib Ali (https://kuraib.site). MIT licence.
 *
 * Pass the project settings as the Workflow `args` (the contents of release-review.config.json).
 * Every setting is optional; each one makes the review sharper. See release-review.config.example.json.
 */
// Run by name with no settings, it reviews the project in the current folder and the current branch.
const cfg = Object.assign({ project: 'this project', repoPath: 'the current working directory' }, args && typeof args === 'object' ? args : {})

const list = (x) => (Array.isArray(x) ? x : x ? [x] : [])
const bullets = (x) => list(x).map((s) => `- ${s}`).join('\n')
const or = (v, d) => (v === undefined || v === null || v === '' ? d : v)

const range = or(cfg.range, 'the commits on the current branch that are not on the default branch (find them with git log and git merge-base)')
const today = or(cfg.today, 'unknown: read it from the system clock with a shell command if you need it')
const scratch = or(cfg.scratchDir, 'a new folder of your own under the system temp directory')
const keyPages = list(cfg.keyPages)
const pagesText = keyPages.length ? keyPages.join(', ') : 'the home page, the main service or product pages, the contact page, one article and every page the change touched'

const BASE = `You are one of 21 role-based reviewers re-testing a release of ${cfg.project} before it goes live.
Today: ${today}.

WHAT CHANGED
- Code: the repository at ${cfg.repoPath}, change range ${range}. Read it with git log -p and git show; read the files themselves too.
${cfg.changeSummary ? `- Summary from the owner:\n${cfg.changeSummary}` : '- No summary was given: work out what changed from the git history.'}

WHERE TO LOOK
- Built output: ${or(cfg.buildDir, 'none given (find the build folder, or review the source only)')}.
- Local preview of that build: ${or(cfg.previewUrl, 'none given (skip the in-browser checks, or say what you could not test)')}.
- Live site before the release: ${or(cfg.liveUrl, 'none given')}.
${list(cfg.references).length ? `- Reference documents (audits, plans, specs):\n${bullets(cfg.references)}` : ''}
${cfg.tools ? `- Tools available: ${cfg.tools}` : '- Browser checks: use any headless browser already installed for the project (Playwright or Puppeteer). If none is available, say which checks you could not run.'}
- Put any scripts, screenshots or notes you make in ${scratch}, in a sub-folder named after your role.

HARD RULES
- READ-ONLY. Do not edit, create or delete files in the repository or its build. No git commit, checkout, reset, stash or push. Do not run builds, generators or anything that writes to the build folder: other reviewers are reading it at the same time. Reading files, grep, one-off read-only scripts, a browser against the preview or the live site, and fetching public pages are fine.
- Do not submit real forms, send messages, buy anything or call paid APIs.
${list(cfg.rules).length ? `- The owner's rules for this project (a break is at least high severity):\n${bullets(cfg.rules)}` : '- The owner gave no extra rules: check the project for written rules (README, CONTRIBUTING, CLAUDE.md, AGENTS.md, a style guide) and apply what you find.'}
- Report only real, evidenced problems. Every finding needs concrete evidence: file:line, URL plus the exact text, or command output. Style preferences are not defects. Things that are fine go under passes.
- Severity: critical (breaks indexing, a page, a form, a build or an owner rule), high (wrong fact, broken link, schema error, visible bug, security or privacy problem), medium (inconsistency or a missed item from the reference documents), low (polish).
- Say what you could not test, and why, under checked.`

const FINDINGS = {
  type: 'object',
  properties: {
    role: { type: 'string' },
    checked: { type: 'array', items: { type: 'string' }, description: 'What you actually tested, one line each, including what you could not test' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['critical', 'high', 'medium', 'low'] },
          where: { type: 'string', description: 'URL path or file:line' },
          problem: { type: 'string' },
          evidence: { type: 'string' },
          fix: { type: 'string' },
        },
        required: ['severity', 'where', 'problem', 'evidence', 'fix'],
      },
    },
    passes: { type: 'array', items: { type: 'string' } },
  },
  required: ['role', 'checked', 'findings', 'passes'],
}

const ROLES = [
  ['technical-seo', 'Technical SEO auditor', 'Crawling and indexing. Every sitemap lists only pages that return 200, are indexable and canonical to themselves. No noindex page in a sitemap or llms.txt. A robots meta tag and a canonical URL on every page. Redirects are permanent where they should be, with no chains, loops or redirect sources that are still served as files. robots.txt allows what should be crawled. Compare with the live site for anything that used to work and now does not.'],
  ['schema', 'Structured data specialist', 'Parse every JSON-LD block on every built page. Valid JSON; every @id reference resolves; types and required or recommended properties fit the page (Article, BlogPosting, Product, Service, FAQPage, BreadcrumbList, Organization or Person); FAQ and breadcrumb text match the visible text exactly (no HTML entities, no stray spaces); dates are ISO and consistent; no entity is defined two different ways across pages.'],
  ['on-page', 'On-page SEO editor', 'On every page: exactly one H1; no skipped heading levels; title 60 characters or fewer; meta description present and 155 or fewer; headings say what the section is about (no bare "Questions", "Learn more" or slogan headings where a keyword fits); the main keyword appears early; headings the owner asked to keep are unchanged versus the live site.'],
  ['fact-content', 'Fact-checker for changed content', 'For every factual claim added or changed in this release (figures, dates, product and platform features, laws, quotes), open the cited source yourself and confirm it says exactly that. Flag claims with no source, sources that do not support the claim, and advice that is out of date (retired features, renamed reports, old limits).'],
  ['fact-site', 'Fact-checker for site-wide consistency', 'Check that the site agrees with itself: counts (case studies, clients, products), prices or the absence of prices, service lists, locations, languages, credentials, dates and contact details are the same on every page, in llms.txt, in structured data and in any data files that feed a chatbot or assistant. Report each contradiction with both places.'],
  ['copy', 'Copy editor', 'Read every piece of new or changed visible text (use the diffs). Find typos, grammar errors, doubled words, broken sentences left by find-and-replace (" ,", "..", a missing "and"), wrong apostrophes or dashes against the house style, and sentences that no longer make sense after an edit. Quote each one exactly.'],
  ['links', 'Internal link analyst', 'Extract every internal link from every built page. Each must resolve to a real page or a redirect that lands on one; nothing links to a retired or redirected address. Find orphan pages (in a sitemap but linked from nowhere), broken #anchors, generic anchor text repeated for different targets ("Read more"), and pages that lost inbound links in this release.'],
  ['performance', 'Performance engineer', 'Measure the pages the release touched: weight of HTML, CSS, JS, fonts and images; render-blocking resources; image sizes and formats; font loading. If a speed claim was made in this release, re-measure it fairly (same throttling, several runs, compressed delivery the way production serves it) and say whether it holds.'],
  ['a11y', 'Accessibility reviewer', 'Images have fitting alt text (decorative ones empty); every form field has a label and its error message is tied to it with aria-describedby; one main landmark per page; buttons and links have distinct accessible names; headings are in order; focus is visible; nothing important is reachable only by mouse. Test the changed forms and interactive parts in a browser.'],
  ['visual-mobile', 'Mobile visual QA', `Screenshot at 360 and 390 px wide (scroll the page first so lazy and fade-in content appears) on the preview: ${pagesText}. Look at the screenshots. Report overlapping or clipped text, sideways scroll, tables or code that overflow, buttons that wrap past two lines, elements that touch, and anything that differs from the live site without being part of the change.`],
  ['visual-desktop', 'Desktop visual QA', `Screenshot at 1280 and 1440 px (scroll first) on the preview: ${pagesText}. Compare with the live site. Report unintended visual changes (fonts, spacing, footer, layout, line breaks in headlines) besides the intended ones, and say which earlier changes ship with this release.`],
  ['share-cards', 'Social share reviewer', 'On every page: og:title, og:description, og:url, og:image and twitter:image are present; the image file exists and its size matches og:image:width and og:image:height; og:image:alt and twitter:image:alt describe the image. Open several share images and check the text on them matches the page and is readable.'],
  ['dates', 'Date consistency auditor', 'For every page compare the sitemap lastmod, the structured data datePublished and dateModified, article:modified_time, and any visible "Updated" or "Reviewed" date. Flag disagreements, dates in the future, datePublished after dateModified, and pages whose content changed in this release but whose dates did not move (or the other way round).'],
  ['code-review', 'Code reviewer', 'Review the code changes in the range (not the copy). Look for real bugs: wrong logic, crashes on edge cases, time-zone mistakes, duplicated logic that can drift, validation that differs between client and server, checks that run after the damage is done, and anything that would break the build or the deploy.'],
  ['tests', 'Test engineer', 'Run the project test suite and its type-check exactly as its own scripts define them (check that the type-check really checks files). Report failures exactly. Then name the important behaviours changed in this release that have no test, and the owner rules that no test guards.'],
  ['security-privacy', 'Security and privacy reviewer', 'In the changed code and the built output: no secrets, keys, tokens or private data; no personal data of customers or prospects in a public repository; forms validate on the server and escape output; security headers and Content-Security-Policy still allow what the pages need and nothing more; third-party scripts and tracking match the consent setup.'],
  ['owner-rules', 'Owner-rules compliance officer', 'Check every page and file the release touched against the owner\'s rules listed above and any rules written in the repository. Search the whole built site, not just the changed lines, for each rule (banned phrases, prices, claims, required wording, headings that must not change). Also check the commits against the project\'s commit rules.'],
  ['migration', 'URL and release-process specialist', 'Audit any moved or removed page: the new address is served with matching canonical, og:url, breadcrumbs and schema @ids; nothing in the source or the build still points to the old address; the redirect is permanent and has no chain. Then check the release itself: is the build that was reviewed the same as what will be deployed (uncommitted changes, branches behind the main branch, deploy settings that skip some commits)?'],
]

const skip = list(cfg.skipRoles)
const extra = list(cfg.extraRoles).map((r) => [r.key, r.title, r.task])
const roles = [...ROLES.filter(([key]) => !skip.includes(key)), ...extra]

phase('Review')
const reviews = await parallel(roles.map(([key, title, task]) => () =>
  agent(`${BASE}\n\nYOUR ROLE: ${title}.\nYOUR TASK: ${task}\n\nReturn your role as "${key}".`,
    { label: `review:${key}`, phase: 'Review', schema: FINDINGS })))

const done = reviews.filter(Boolean)
if (done.length < roles.length) log(`${roles.length - done.length} reviewer(s) returned nothing; their areas are not covered`)
const all = []
done.forEach((r) => (r.findings || []).forEach((f) => all.push({ id: `F${all.length + 1}`, role: r.role, ...f })))
log(`${done.length}/${roles.length} reviewers returned; ${all.length} findings before challenge`)

const VERDICTS = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          verdict: { type: 'string', enum: ['confirmed', 'refuted', 'uncertain'] },
          severity: { type: 'string', enum: ['critical', 'high', 'medium', 'low'] },
          reason: { type: 'string' },
        },
        required: ['id', 'verdict', 'severity', 'reason'],
      },
    },
  },
  required: ['verdicts'],
}

phase('Challenge')
const findingsText = JSON.stringify(all, null, 1)
const SKEPTICS = [
  ['skeptic-evidence', 'Re-run or re-read the evidence for every finding yourself (open the file, the built page, the URL). A finding survives only if you can reproduce it. Mark it refuted when the evidence is wrong or the behaviour is intended by the change. If it is real but older than this release, keep it confirmed and say "pre-existing" in the reason.'],
  ['skeptic-impact', 'Challenge every finding on impact and intent: is it a real defect for users, search engines or the owner\'s rules, or a preference, a false alarm from a naive check (wrong character counts, intended changes treated as regressions), or already fixed? Re-check enough evidence to decide, and correct the severity.'],
]
const challenges = all.length
  ? await parallel(SKEPTICS.map(([key, how]) => () =>
      agent(`${BASE}\n\nYOUR ROLE: adversarial skeptic (${key}). Your job is to REFUTE the findings of ${done.length} reviewers. ${how} Default to "uncertain" when you cannot check. Return one verdict per finding id.\n\nFINDINGS:\n${findingsText}`,
        { label: key, phase: 'Challenge', schema: VERDICTS })))
  : []

const byId = {}
challenges.filter(Boolean).forEach((c, i) => (c.verdicts || []).forEach((v) => { (byId[v.id] = byId[v.id] || []).push({ skeptic: SKEPTICS[i][0], ...v }) }))
const judged = all.map((f) => {
  const vs = byId[f.id] || []
  const refuted = vs.filter((v) => v.verdict === 'refuted').length
  const confirmed = vs.filter((v) => v.verdict === 'confirmed').length
  const status = refuted === 2 ? 'refuted' : confirmed === 2 ? 'confirmed' : confirmed >= 1 && refuted === 0 ? 'likely' : refuted >= 1 && confirmed === 0 ? 'doubtful' : 'split'
  return { ...f, status, skeptics: vs }
})
const count = (s) => judged.filter((j) => s.includes(j.status)).length
log(`after challenge: ${count(['confirmed'])} confirmed, ${count(['likely'])} likely, ${count(['split', 'doubtful'])} split or doubtful, ${count(['refuted'])} refuted`)

phase('Verdict')
const coverage = done.map((r) => ({ role: r.role, checked: r.checked, passes: r.passes }))
const report = await agent(`${BASE}

YOUR ROLE: review lead and completeness critic (the last agent). Below are the reviewers' coverage notes and every finding with the two skeptics' verdicts.
1) For every finding that both skeptics did not refute, make the final call yourself, checking the evidence where the skeptics disagree. Keep only real problems.
2) Completeness: name anything important that no reviewer covered, and check the most important gap yourself.
3) Write the final report in plain words, in this order:
   VERDICT: ready, ready after fixes, or not ready, in one or two sentences.
   CONFIRMED PROBLEMS: a table of severity, where, problem, fix, most severe first. Group small items.
   DROPPED: findings you rejected, one line each with the reason.
   RE-TESTED AND PASSED: the main things that work.
   COULD NOT BE TESTED: what still needs a human or the live deploy, with the exact checks to run.

REVIEWER COVERAGE:
${JSON.stringify(coverage, null, 1)}

FINDINGS WITH SKEPTIC VERDICTS:
${JSON.stringify(judged, null, 1)}`,
  { label: 'lead:verdict', phase: 'Verdict' })

return { project: cfg.project, reviewers: done.length, findings: judged, report }
