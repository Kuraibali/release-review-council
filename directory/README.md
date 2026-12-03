# Release Review Council (directory edition)

21 agents review a website release before it goes live. 18 specialists check the changes, 2 skeptics try to prove each finding wrong, and a lead makes the final call.

Built by [Kuraib Ali](https://kuraib.site), digital marketing and web developer in Dubai. I built it to re-test my own site's releases, and it now runs before every one.

This is the edition listed in the Claude plugin directory. It runs the council as ordinary subagents from the skill's instructions, so it needs nothing but Claude Code. The [full edition on GitHub](https://github.com/Kuraibali/release-review-council) runs the same council as a background workflow, which is faster on large sites. Both give the same review.

## How it works

| Stage | Agents | What they do |
|---|---|---|
| Review | 18 | Each takes one role, works read-only and returns evidenced findings |
| Challenge | 2 | One re-runs the evidence for every finding; one judges impact and intent |
| Verdict | 1 | Makes the final call, checks for gaps, writes the report |

The 18 roles: technical SEO, structured data, on-page SEO, facts in changed content, site-wide consistency, copy, internal links, performance, accessibility, mobile visuals, desktop visuals, share cards, dates, code, tests, security and privacy, owner rules, and URL moves plus the release process.

Every finding needs evidence a stranger can re-check: a file and line, a URL and the exact text, or command output. A finding is confirmed only when both skeptics confirm it.

## Use

In your project, run:

```
/release-review-council:release-review
```

The skill reads `release-review.config.json` from your repository root. If there is none, it works out the settings from your project, asks you for anything it cannot find, and offers to save them. The fields are in [the example](skills/release-review/release-review.config.example.json).

## What it will not do

- Change your code. Every reviewer is read-only; fixing is a separate step you approve.
- Submit forms, send messages or call paid APIs.

## Cost

21 agents reading a whole site is a heavy run: expect millions of tokens on a large site. Use `skipRoles` for a lighter run.

## Credits and licence

Created by Kuraib Ali, [kuraib.site](https://kuraib.site). MIT licence: use it, change it and share it, and keep the copyright notice in [LICENSE](LICENSE).
