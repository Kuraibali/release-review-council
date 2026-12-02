# Example run: a two-page test site

A tiny static site with one release commit that added a second H1 to the home page and a link to a menu page that does not exist. The run used 2 of the 18 reviewers (`on-page` and `links`), so 5 agents in all. It took 2 minutes 17 seconds (3 December 2026).

## Settings

```json
{
  "project": "Sample Bakery (test site)",
  "repoPath": "/path/to/site",
  "range": "HEAD~1..HEAD",
  "changeSummary": "New homepage tagline and a link to the menu page.",
  "rules": ["Every page has exactly one H1."],
  "skipRoles": ["technical-seo", "schema", "fact-content", "fact-site", "copy", "performance", "a11y", "visual-mobile", "visual-desktop", "share-cards", "dates", "code-review", "tests", "security-privacy", "owner-rules", "migration"]
}
```

## What happened

| Stage | Result |
|---|---|
| Review | 2 reviewers, 6 findings |
| Challenge | 4 confirmed by both skeptics, 2 refuted by both |
| Verdict | Not ready: fix two things first |

Confirmed, and counted once each although two reviewers reported them:

| Severity | Where | Problem | Fix |
|---|---|---|---|
| critical | `index.html` | The release added a second H1 (`Fresh bread daily`), breaking the owner rule | Keep one H1; make the tagline a paragraph |
| high | `index.html`, `/menu.html` | The new menu link points to a page that is not in the build or the history | Add the page in this release, or hold the link |

Refuted by both skeptics: "the tagline heading has no keyword" and "the About page H1 is generic". Both were style preferences, not defects, and the second was older than the release.

Found by the lead, which no reviewer covered: neither page sets `<html lang>`, a viewport or a charset. Marked low and older than the release.
