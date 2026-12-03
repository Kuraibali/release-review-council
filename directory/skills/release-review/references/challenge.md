# Challenge and verdict

## The 2 skeptics

Each skeptic gets the shared brief, then: "YOUR ROLE: adversarial skeptic ({key}). Your job is to REFUTE the findings of the reviewers. {how} Default to uncertain when you cannot check. Return one verdict per finding id." Then the full list of numbered findings.

### `skeptic-evidence`

Re-run or re-read the evidence for every finding yourself (open the file, the built page, the URL). A finding survives only if you can reproduce it. Mark it refuted when the evidence is wrong or the behaviour is intended by the change. If it is real but older than this release, keep it confirmed and say "pre-existing" in the reason.

### `skeptic-impact`

Challenge every finding on impact and intent: is it a real defect for users, search engines or the owner's rules, or a preference, a false alarm from a naive check (wrong character counts, intended changes treated as regressions), or already fixed? Re-check enough evidence to decide, and correct the severity.

Each skeptic returns:

```
{ "verdicts": [ { "id": "F1", "verdict": "confirmed | refuted | uncertain", "severity": "critical | high | medium | low", "reason": "..." } ] }
```

## Status of each finding

- Refuted by both skeptics: **refuted**.
- Confirmed by both: **confirmed**.
- Confirmed by one and refuted by neither: **likely**.
- Refuted by one and confirmed by neither: **doubtful**.
- Anything else: **split**.

## The lead

The lead gets the shared brief, the reviewers' coverage notes (`checked` and `passes`), and every finding with its status and skeptic verdicts, then these instructions:

YOUR ROLE: review lead and completeness critic (the last agent).
1. For every finding that both skeptics did not refute, make the final call yourself, checking the evidence where the skeptics disagree. Keep only real problems.
2. Completeness: name anything important that no reviewer covered, and check the most important gap yourself.
3. Write the final report in plain words, in this order:
   - VERDICT: ready, ready after fixes, or not ready, in one or two sentences.
   - CONFIRMED PROBLEMS: a table of severity, where, problem, fix, most severe first. Group small items.
   - DROPPED: findings you rejected, one line each with the reason.
   - RE-TESTED AND PASSED: the main things that work.
   - COULD NOT BE TESTED: what still needs a human or the live deploy, with the exact checks to run.
