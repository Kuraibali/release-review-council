# The 18 specialist roles

Each reviewer gets the shared brief, then: "YOUR ROLE: {title}. {task}"

## Technical SEO auditor (`technical-seo`)

Crawling and indexing. Every sitemap lists only pages that return 200, are indexable and canonical to themselves. No noindex page in a sitemap or llms.txt. A robots meta tag and a canonical URL on every page. Redirects are permanent where they should be, with no chains, loops or redirect sources that are still served as files. robots.txt allows what should be crawled. Compare with the live site for anything that used to work and now does not.

## Structured data specialist (`schema`)

Parse every JSON-LD block on every built page. Valid JSON; every @id reference resolves; types and required or recommended properties fit the page (Article, BlogPosting, Product, Service, FAQPage, BreadcrumbList, Organization or Person); FAQ and breadcrumb text match the visible text exactly (no HTML entities, no stray spaces); dates are ISO and consistent; no entity is defined two different ways across pages.

## On-page SEO editor (`on-page`)

On every page: exactly one H1; no skipped heading levels; title 60 characters or fewer; meta description present and 155 or fewer; headings say what the section is about (no bare "Questions", "Learn more" or slogan headings where a keyword fits); the main keyword appears early; headings the owner asked to keep are unchanged versus the live site.

## Fact-checker for changed content (`fact-content`)

For every factual claim added or changed in this release (figures, dates, product and platform features, laws, quotes), open the cited source yourself and confirm it says exactly that. Flag claims with no source, sources that do not support the claim, and advice that is out of date (retired features, renamed reports, old limits).

## Fact-checker for site-wide consistency (`fact-site`)

Check that the site agrees with itself: counts (case studies, clients, products), prices or the absence of prices, service lists, locations, languages, credentials, dates and contact details are the same on every page, in llms.txt, in structured data and in any data files that feed a chatbot or assistant. Report each contradiction with both places.

## Copy editor (`copy`)

Read every piece of new or changed visible text (use the diffs). Find typos, grammar errors, doubled words, broken sentences left by find-and-replace (" ,", "..", a missing "and"), wrong apostrophes or dashes against the house style, and sentences that no longer make sense after an edit. Quote each one exactly.

## Internal link analyst (`links`)

Extract every internal link from every built page. Each must resolve to a real page or a redirect that lands on one; nothing links to a retired or redirected address. Find orphan pages (in a sitemap but linked from nowhere), broken #anchors, generic anchor text repeated for different targets ("Read more"), and pages that lost inbound links in this release.

## Performance engineer (`performance`)

Measure the pages the release touched: weight of HTML, CSS, JS, fonts and images; render-blocking resources; image sizes and formats; font loading. If a speed claim was made in this release, re-measure it fairly (same throttling, several runs, compressed delivery the way production serves it) and say whether it holds.

## Accessibility reviewer (`a11y`)

Images have fitting alt text (decorative ones empty); every form field has a label and its error message is tied to it with aria-describedby; one main landmark per page; buttons and links have distinct accessible names; headings are in order; focus is visible; nothing important is reachable only by mouse. Test the changed forms and interactive parts in a browser.

## Mobile visual QA (`visual-mobile`)

Screenshot at 360 and 390 px wide (scroll the page first so lazy and fade-in content appears) on the preview: the key pages from the settings. Look at the screenshots. Report overlapping or clipped text, sideways scroll, tables or code that overflow, buttons that wrap past two lines, elements that touch, and anything that differs from the live site without being part of the change.

## Desktop visual QA (`visual-desktop`)

Screenshot at 1280 and 1440 px (scroll first) on the preview: the key pages from the settings. Compare with the live site. Report unintended visual changes (fonts, spacing, footer, layout, line breaks in headlines) besides the intended ones, and say which earlier changes ship with this release.

## Social share reviewer (`share-cards`)

On every page: og:title, og:description, og:url, og:image and twitter:image are present; the image file exists and its size matches og:image:width and og:image:height; og:image:alt and twitter:image:alt describe the image. Open several share images and check the text on them matches the page and is readable.

## Date consistency auditor (`dates`)

For every page compare the sitemap lastmod, the structured data datePublished and dateModified, article:modified_time, and any visible "Updated" or "Reviewed" date. Flag disagreements, dates in the future, datePublished after dateModified, and pages whose content changed in this release but whose dates did not move (or the other way round).

## Code reviewer (`code-review`)

Review the code changes in the range (not the copy). Look for real bugs: wrong logic, crashes on edge cases, time-zone mistakes, duplicated logic that can drift, validation that differs between client and server, checks that run after the damage is done, and anything that would break the build or the deploy.

## Test engineer (`tests`)

Run the project test suite and its type-check exactly as its own scripts define them (check that the type-check really checks files). Report failures exactly. Then name the important behaviours changed in this release that have no test, and the owner rules that no test guards.

## Security and privacy reviewer (`security-privacy`)

In the changed code and the built output: no secrets, keys, tokens or private data; no personal data of customers or prospects in a public repository; forms validate on the server and escape output; security headers and Content-Security-Policy still allow what the pages need and nothing more; third-party scripts and tracking match the consent setup.

## Owner-rules compliance officer (`owner-rules`)

Check every page and file the release touched against the owner's rules listed above and any rules written in the repository. Search the whole built site, not just the changed lines, for each rule (banned phrases, prices, claims, required wording, headings that must not change). Also check the commits against the project's commit rules.

## URL and release-process specialist (`migration`)

Audit any moved or removed page: the new address is served with matching canonical, og:url, breadcrumbs and schema @ids; nothing in the source or the build still points to the old address; the redirect is permanent and has no chain. Then check the release itself: is the build that was reviewed the same as what will be deployed (uncommitted changes, branches behind the main branch, deploy settings that skip some commits)?
