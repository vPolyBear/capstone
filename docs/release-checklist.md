# Release Checklist — v1.0.0

Print the wall-clock time next to each phase the first time you run it. That number is what you will quote in Week 16 when someone asks how long a release takes.

---

## Phase 1 — Freeze (before you tag anything)

- [X] Every change intended for v1.0.0 is merged to the default branch.
- [X] CI is green on that exact commit — not on "a commit like it."
- [X] The full test suite passes locally *and* in CI; no skipped tests added this week.
- [X] Every open defect is either fixed or deliberately deferred **in writing**, with an ID, a severity, and a one-line reason.
- [X] `docs/requirements.md` traceability: every Must-have requirement is marked done, or explicitly moved out of v1.0.0 scope with a note.

## Phase 2 — Configuration and secrets

- [X] `.env.example` lists **every** variable the app reads, with a comment per
      variable: what it does, required or optional, where to get it, safe local value.
- [X] No real secret is in the working tree: `git ls-files | xargs grep -InE '(api[_-]?key|secret|password|token)\s*[:=]'`
- [X] No real secret is in the history either (run your secret scanner over the repo,
      not just the checkout). If one ever was: **rotate the credential first**, then
      decide whether rewriting history is worth it.
- [X] `.env`, credential files, and local databases are in `.gitignore`.
- [X] Every secret the deploy needs exists in the host's secret store, not in a file.

## Phase 3 — Reproducibility

- [X] The documented setup path runs from a **fresh clone** with no manual steps that are not written down. Time it.
- [X] The setup path runs on an environment that is **not your development machine**.  Record where, when, and how long it took.
- [X] `README.md` prerequisites match reality — including versions.

## Phase 4 — Version and tag

- [X] Version number chosen and justified (semantic versioning: MAJOR.MINOR.PATCH).
- [X] Version string updated everywhere it appears (package metadata, `--version`
      output, an about page). Grep for the old one.
- [X] Annotated tag created and pushed:
      `git tag -a v1.0.0 -m "v1.0.0 — <one line>"` then `git push origin v1.0.0`
- [X] Release published on the tag, with notes a stranger can read, and the built
      artifact attached if your project ships one.

## Phase 5 — Legal

- [X] `LICENSE` exists at the repository root and names a real license.
- [X] The SPDX identifier appears in `README.md` (e.g. `MIT`, `Apache-2.0`).
- [X] Third-party licenses inventoried in `THIRD-PARTY-NOTICES.md`; every attribution
      obligation actually satisfied.
- [X] Your institution's intellectual-property policy checked before publishing.
      This is orientation, not legal advice — ask, in writing, and keep the answer.

## Phase 6 — Deploy and verify

- [X] Deployed from the **tag**, not from your laptop's working copy.
- [X] Smoke test run against the deployed instance, not against localhost.
- [X] Health/liveness check returns success; you can see logs.
- [X] A person who is not you loaded the URL (or installed the artifact) and got something sensible. Write down what they said.

## Phase 7 — Close the loop

- [X] `docs/deployment.md` updated with what you actually did, not what you planned.
- [X] Hours logged for this release, honestly.
- [X] Handoff guide (`docs/handoff.md`) updated with anything you learned today.
- [X] Anything you had to remember instead of read is now written down.