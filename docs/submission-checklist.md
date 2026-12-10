# Final Submission Checklist

Copy this into your repository as `docs/submission-checklist.md`, fill in the **Path** and
**Evidence** columns, and check nothing off until you have *looked at the file*. A checkbox
ticked from memory is a lie you are telling yourself on the most expensive day of the course.

Repository: `Katherine Spencer / https://github.com/vPolyBear/capstone.git`  ·  Tag submitted: `v1.0.1`  ·  Commit: `2156c7b718bdb11e3e3282361abd586f27eb32fd`

---

## Gates (fail either one and the rubric does not get read)

- [X] The grader can open the repository link in a private browser window, or has been added
      as a collaborator and has accepted. **Verify from a logged-out browser.**
- [X] No live credential anywhere in the working tree *or* the history. Run the sweep, and
      rotate anything you find — deleting a key from history does not un-leak it.

---

## Rubric-line evidence table

| # | Rubric line | Path in your repo | Evidence (one line — what proves it) | Done |
|---|---|---|---|---|
| 1 | Working software, Must requirements | `src/` + v1.0.0 | App successfully launches and the Must requirements are in Section 5 with the acceptance criteria & 6 | Yes |
| 2 | Requirements specification | `docs/requirements.md` | Has the Purpose and Scope, Stakehlders and Personas, Definitions, Assumptions and Dependencies, Functional Requirements, Non-Functional Requirements, and Out of Scope | Yes |
| 3 | Technical specification | `docs/architecture.md` | Provides the base architecture for the system, which includes, the system context, containers, components, interface contracts, data model, error handling and edge cases, external and nondeterministic dependcies, and traceability | Yes |
| 4 | Architecture decision records (≥5) | `docs/adr/` | Includes ADRs 0001-0005 for the Framework, DataStore, Hosting, and AISuggestions | Yes |
| 5 | Test plan, suite, results | `docs/test-plan.md`, `tests/`, `docs/test-results.md` | Provides what is tested for the overall system, including what's in the scope, out of scope, test levels, environment, entry criteria, exit criteria, and schedule | Yes |
| 6 | Defect log | `docs/defect-log.md` | Statements the defect in the system both the closed and fixed, and open and accpeted: DEF-001-DEF-010 | Yes |
| 7 | README, clean-machine proven | `README.md` | Describes what is in the system and how to run it to get a clean machine, and states the successful expect messages for the clean-machine | Yes |
| 8 | Runbook + handoff guide | `docs/runbook.md`, `docs/handoff.md` | States how to run the actual app and the checks that should be typically hit during in, in addition to how to rotate a credential. Then the other states what happens when the repository is handed off and what can happen during it | Yes |
| 9 | Hours log + estimate-vs-actual | `docs/hours-log.csv` | States all of the hours logged throughout the semseter with the estimate and actual hours logged | Yes |
| 10 | tag, license | `LICENSE` | Final tag at v1.0.0 and an MIT license | Yes |
| 11 | AI usage log + integrity statement | `docs/ai-usage.md` | Provides the logs from the semseter stating what was send, changed, kept, and verified | Yes |
| 12 | Retrospective | `docs/retrospective.md` | States what was set out to be built, the numbers, estimate versus actual, the decision that would be made differently, the hours spent better, what didn't get done, what this process taught me, and what I would tell myself in Week 1 | Yes |

---

## Consistency sweep (the cheapest points in the course)

- [X] Every requirement ID referenced in the test plan exists in the requirements spec.
- [X] Every requirement marked **Must** is either passing in `docs/test-results.md` or is an
      open, severity-rated entry in `docs/defect-log.md`. No Must is silently missing.
- [X] The architecture document describes the system **as built**, not as planned in Week 6.
      Every place the build diverged has either an updated diagram or an ADR explaining why.
- [X] The README quickstart commands are copy-pasteable and were pasted, by someone else,
      within the last seven days.
- [X] `LICENSE` is a real license file whose SPDX identifier matches what the README claims.
- [X] The hours log has an entry for all sixteen weeks, including the weeks you did badly.
- [X] Nothing in the repository is named `chapter`, `exercises`, or `project-NN` — those are
      course files, not your project's files.

---

## The last three actions, in this order

1. **Freeze.** Merge everything, push, and stop committing features.
2. **Tag.** Annotated tag on the exact commit you are submitting, then push the tag:

   ```
   git tag -a v1.0.1 -m "Capstone final submission"
   git push origin v1.0.1
   git rev-parse v1.0.1^{commit}
   ```

3. **Submit.** Paste the submission block — repository URL, tag, full commit SHA, the
   one-line "what runs and what does not", and your signed integrity statement.

---

## Submission block

```
Repository:   https://github.com/vPolyBear/capstone.git
Tag:          v1.0.1
Commit SHA:   2156c7b718bdb11e3e3282361abd586f27eb32fd
Access:       public
Runs on:      iOS iPhone 11 Pro in Expo Go — clean-machine test 2026-12-10, by Katherine Spencer
Known gaps:   FR-AIA-01 (AC-1 & AC-2), FR-AIA-04 (AC-1 & AC-2), NFR-PERF-01, NFR-AVA-01, The only gap in these requirements is that the AI part of the AI Analysis can take longer than 25 seconds so this then causes other parts to technically fail because then those would also take longer. 
Integrity:    I wrote or directly supervised every line in this repository. My use of AI assistance is disclosed in docs/ai-usage.md. — Katherine Spencer, 2026-12-10
```