---
name: release-review
description: Run the Release Review Council on a website or web app release before it goes live. 18 specialist reviewers (technical SEO, structured data, on-page, facts, copy, links, performance, accessibility, mobile and desktop visuals, share cards, dates, code, tests, security, owner rules, URL moves) check the changes read-only, 2 skeptics try to refute every finding, and a lead writes the verdict. Use when the user asks for a release review, a pre-launch check, a full re-test of a branch, or "use the 21 agents".
argument-hint: "[path to release-review.config.json]"
---

# Release Review Council

Built by Kuraib Ali (https://kuraib.site). MIT licence.

The user has asked for this review by invoking this skill, which is their opt-in to a multi-agent run.
It starts 21 subagents and uses a lot of tokens (often several million on a large site). Say so in one line
before you start, unless the user has already accepted that.

## 1. Settings

Look for `release-review.config.json` at the repository root (or the path the user passed). Its fields
are shown in [release-review.config.example.json](release-review.config.example.json). Every field is optional.

If there is no file, build the settings yourself and show them to the user before the run:
- `project`: the site or app name (package.json, README).
- `repoPath`: the absolute path of the repository.
- `range`: the commits under review, for example `main..HEAD` (find the base with `git merge-base`).
- `buildDir`: the built output folder (dist, build, out, .next, public).
- `previewUrl`: a local server for that build, if one runs. Start the project's own preview command if it has one.
- `liveUrl`: the production site.
- `rules`: the owner's rules. Read README, CONTRIBUTING and any style guide or agent instruction files in the repository,
  and ask the user for anything that matters (headings that must not change, banned claims, required wording).
- `keyPages`: the pages that matter most.
- `today`: today's date.
- `scratchDir`: a temp folder for the reviewers' scripts and screenshots, outside the repository.
- `skipRoles` and `extraRoles`: roles to leave out, and the user's own roles (`key`, `title`, `task`).
Offer to save the settings as `release-review.config.json` so the next run reuses them.

## 2. Before the run

- Build the project so the built output matches the code under review, and start the preview if there is one.
- Note any uncommitted changes: the reviewers review what is on disk.
- Do not edit the repository while the review runs; the reviewers read it at the same time.

## 3. Review: 18 specialists

Fill in the shared brief in [references/brief.md](references/brief.md) with the settings. Then start one subagent per role in
[references/roles.md](references/roles.md), all in parallel (in batches if your environment limits how many run at once),
leaving out `skipRoles` and adding `extraRoles`. Each subagent gets the filled-in brief, its role title and its task,
and must return the JSON shape at the end of the brief.

Collect every finding and number them F1, F2, F3 and so on, keeping the role that raised each one.

## 4. Challenge: 2 skeptics

Start the two skeptics in [references/challenge.md](references/challenge.md) in parallel. Each gets the brief, its role, and
every numbered finding, and returns one verdict per finding. Then set each finding's status with the rule in that file.

## 5. Verdict: 1 lead

Start the lead with the brief, every reviewer's `checked` and `passes` notes, and the findings with their statuses and
skeptic verdicts, using the lead instructions in [references/challenge.md](references/challenge.md). The lead's report is the result.

## 6. After the run

Give the user the lead's verdict first, then the confirmed problems as a short table (severity, where, problem, fix),
then what was dropped and what could not be tested. Keep the full findings available on request.

Then offer to fix the confirmed problems. When fixing: check each finding yourself before changing anything,
rebuild, run the tests and the type-check the way the project defines them, and re-check the built pages.
For a second pass, run the council again on the fixed commit; a review only certifies the exact build it read.
