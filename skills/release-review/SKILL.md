---
name: release-review
description: Run the Release Review Council on a website or web app release before it goes live. 18 specialist reviewers (technical SEO, structured data, on-page, facts, copy, links, performance, accessibility, mobile and desktop visuals, share cards, dates, code, tests, security, owner rules, URL moves) check the changes read-only, 2 skeptics try to refute every finding, and a lead writes the verdict. Use when the user asks for a release review, a pre-launch check, a full re-test of a branch, or "use the 21 agents".
argument-hint: "[path to release-review.config.json]"
---

# Release Review Council

Built by Kuraib Ali (https://kuraib.site). MIT licence.

The user has asked for this review by invoking this skill, which is their opt-in to a multi-agent run.
It runs 21 agents and uses a lot of tokens (often several million on a large site). Say so in one line
before you start, unless the user has already accepted that.

## 1. Settings

Look for `release-review.config.json` at the repository root (or the path the user passed). Its fields
are described in [release-review.config.example.json](release-review.config.example.json). Every field is optional.

If there is no file, build the settings yourself and show them to the user before the run:
- `project`: the site or app name (package.json, README).
- `repoPath`: the absolute path of the repository.
- `range`: the commits under review, for example `main..HEAD` or `<base-sha>..HEAD` (use `git merge-base`).
- `buildDir`: the built output folder (dist, build, out, .next, public...).
- `previewUrl`: a local server for that build, if one runs. Start the project's own preview command if it has one.
- `liveUrl`: the production site.
- `rules`: the owner's rules. Read README, CONTRIBUTING, CLAUDE.md, AGENTS.md and any style guide, and ask the user
  for anything that matters (headings that must not change, banned claims, no prices, required wording).
- `keyPages`: the pages that matter most.
- `today`: today's date from the system clock (workflow scripts cannot read the clock).
- `scratchDir`: a temp folder for the reviewers' scripts and screenshots, outside the repository.
Offer to save the settings as `release-review.config.json` so the next run reuses them.

## 2. Before the run

- Build the project so the built output matches the code under review, and start the preview if there is one.
- Commit or note uncommitted changes: the reviewers review what is on disk.
- Do not edit the repository while the review runs; the reviewers read it at the same time.

## 3. Run it

Preferred: call the Workflow tool with
- `scriptPath`: `${CLAUDE_PLUGIN_ROOT}/workflows/release-review.js`
- `args`: the settings object (as a JSON object, not a string).

The workflow runs in the background. Wait for its completion notice; never predict its results.

If the Workflow tool is not available (some plans need it switched on in `/config`, or an admin disabled it),
run the same design with the Agent tool instead:
1. Read the `BASE` brief and the `ROLES` list in `${CLAUDE_PLUGIN_ROOT}/workflows/release-review.js` and fill in the settings.
2. Start the 18 reviewers as parallel subagents, each with the brief plus its role and task, read-only, each returning
   role, checked, findings (severity, where, problem, evidence, fix) and passes.
3. Number the findings F1, F2..., then start the 2 skeptics with every finding: one re-runs the evidence, one judges
   impact and intent. Each returns a verdict per finding: confirmed, refuted or uncertain, with a severity and a reason.
4. Status per finding: refuted by both is refuted, confirmed by both is confirmed, otherwise likely, doubtful or split.
5. Start the lead with the coverage notes and the judged findings, using the report order in the script.

## 4. After the run

Give the user the lead's verdict first, then the confirmed problems as a short table (severity, where, problem, fix),
then what was dropped and what could not be tested. Keep the full findings available on request.

Then offer to fix the confirmed problems. When fixing: check each finding yourself before changing anything,
rebuild, run the tests and the type-check the way the project defines them, and re-check the built pages.
For a second pass, run the council again on the fixed commit; a review only certifies the exact build it read.
