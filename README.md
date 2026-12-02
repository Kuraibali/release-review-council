# Release Review Council

21 agents review a website release before it goes live. 18 specialists check the changes, 2 skeptics try to prove each finding wrong, and a lead makes the final call.

Built by [Kuraib Ali](https://kuraib.site), digital marketing and web developer in Dubai. I built it to re-test my own site's releases, and it now runs before every one.

## Why it exists

One reviewer misses things. Eighteen reviewers flag a lot of things, and some of them are wrong. So every finding has to survive two skeptics before it reaches the report, and a lead checks what nobody covered.

The first real run, on a release of [kuraib.site](https://kuraib.site) (3 December 2026):

| | |
|---|---|
| Findings raised by the 18 reviewers | 110 |
| Confirmed by both skeptics | 90 |
| Split or doubtful | 16 |
| Thrown out by both skeptics | 4 |
| Run time | about 3 hours 30 minutes |
| Tokens used by the 21 agents | about 6 million |

It caught a release branch that would have undone three live indexing fixes, posts whose corrected text still showed an August date, out-of-date advice in a blog post, and owner-rule breaches that the existing tests did not catch.

A small worked example, with the settings and the verdict, is in [examples/sample-bakery-run.md](examples/sample-bakery-run.md).

## The council

| Stage | Agents | What they do |
|---|---|---|
| Review | 18 | Each takes one role, works read-only and returns evidenced findings |
| Challenge | 2 | One re-runs the evidence for every finding; one judges impact and intent |
| Verdict | 1 | Makes the final call, checks for gaps, writes the report |

The 18 roles: technical SEO, structured data, on-page SEO, facts in changed content, site-wide consistency, copy, internal links, performance, accessibility, mobile visuals (360 and 390 px), desktop visuals (1280 and 1440 px), share cards, dates, code, tests, security and privacy, owner rules, and URL moves plus the release process.

A finding is **confirmed** when both skeptics confirm it, **refuted** when both refute it, and **likely**, **doubtful** or **split** otherwise. The lead decides the rest.

## Install

You need [Claude Code](https://code.claude.com). Inside a session:

```
/plugin marketplace add Kuraibali/release-review-council
/plugin install release-review-council@kuraib-ali
```

Or from a terminal:

```
claude plugin marketplace add Kuraibali/release-review-council
claude plugin install release-review-council@kuraib-ali
```

The council runs as a dynamic workflow. Workflows are available on paid plans and through the API; on Pro, switch them on in `/config`. Without workflows, the skill runs the same design with ordinary subagents.

## Use

1. Build your site so the built output matches the code you want reviewed, and start its local preview if it has one.
2. In your project, run:

```
/release-review-council:release-review
```

The skill reads `release-review.config.json` from your repository root. If there is none, it works out the settings from your project, asks you for anything it cannot find, and offers to save them.

You can also run the workflow by name, with no settings, to review the current project and branch:

```
/release-review-council:review
```

## Settings

Every field is optional. Each one makes the review sharper. Copy [the example](skills/release-review/release-review.config.example.json) to `release-review.config.json` at your repository root.

| Field | What it is |
|---|---|
| `project` | The site or app name |
| `repoPath` | Absolute path of the repository |
| `range` | The commits under review, such as `main..release` |
| `today` | Today's date (the workflow cannot read the clock) |
| `changeSummary` | What the release changes, in your words |
| `buildDir` | The built output folder |
| `previewUrl` | Local server for that build |
| `liveUrl` | The production site, for before and after comparisons |
| `keyPages` | The pages that matter most |
| `references` | Audits, plans or specs the release was meant to follow |
| `rules` | Your own rules; a break is at least high severity |
| `tools` | Browser or test tools the reviewers can use |
| `scratchDir` | Where reviewers put scripts and screenshots, outside the repo |
| `skipRoles` | Role keys to leave out, such as `["share-cards"]` |
| `extraRoles` | Your own roles: `{ "key", "title", "task" }` |

## What it will not do

- Change your code. Every reviewer is read-only; fixing is a separate step you approve.
- Submit forms, send messages or call paid APIs.
- Test your live redirects, headers or server code unless a live or preview URL serves them. The lead lists what still needs a check after you deploy.

## Cost

21 agents reading a whole site is a heavy run. Expect millions of tokens on a large site. Use `skipRoles` for a lighter run, or point `range` at a small change.

## Install numbers

Installing the plugin clones this repository, so GitHub's clone count is the closest public signal to installs. A weekly job saves those numbers, with page views, in [stats/traffic.csv](stats/traffic.csv). The plugin itself sends nothing anywhere.

## Credits and licence

Created by Kuraib Ali, [kuraib.site](https://kuraib.site). MIT licence: use it, change it and share it, and keep the copyright notice in [LICENSE](LICENSE).
