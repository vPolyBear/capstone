# Capstone Retrospective — `Stress Manager`

Every claim in it must be traceable to something already in the repo: an hours-log row, a requirement ID, a defect number, a commit, a change-log entry. A retrospective without evidence is a feeling.

---

## 1. What I set out to build

One paragraph, written from the Week 1 charter without editing it to look prescient.
Then one sentence: **what I actually shipped**, in the same terms.

## 2. The numbers

| | Planned | Actual | Delta |
|---|---:|---:|---:|
| Total hours | 240 | | |
| Hours in construction (Weeks 9–12) | | | |
| Requirements: Must / Should / Could | / / | / / | |
| Musts shipped and passing | | | |
| Defects logged / open at submission | | | |
| Largest single-task estimate error | | | |

Pull every number from `docs/hours-log.csv`, `docs/requirements.md`, and
`docs/defect-log.md`. If a number here disagrees with those files, the files win and you
have a consistency bug to fix before you submit.

## 3. Estimate versus actual

Name your **three worst estimates** by task or requirement ID, with estimate, actual, and
the reason. Then answer the only question that makes this useful:

> What kind of task do I systematically underestimate, and by what multiplier?

State it as a rule with a number in it, not as an intention. "I will plan better" is not a
finding. "Any task that calls an interface I have never personally called before: multiply
my estimate by three" is a finding — and it is a sentence you can use in your first job.

## 4. The decision I would make differently

Pick **one** decision — a scoping call, an ADR, a stack choice, a week you spent on the
wrong thing. State it, state what you knew at the time, state what you know now, and state
what you would do instead. Not five decisions. One, examined honestly.

## 5. The same 240 hours, spent better

Concrete reallocation, in hours, against the work that actually existed:

| Take hours from | Hours | Give them to | Why |
|---|---:|---|---|
| | | | |
| | | | |

The test of a real answer: every row cites something in the repo. "Cut FR-12 (21 hours,
one Should, zero of three test users touched it in the Week 12 demo) and put those hours
into NFR-05, which is a Must and is still failing as DEF-31."

## 6. What did not get done, and what it would take

| ID | What it is | Priority | State today | Remaining effort | Where the plan lives |
|---|---|---|---|---:|---|
| | | | | | |

Every open **Must** belongs in this table. Leaving one out is the single most expensive
omission available to you this week — a grader who finds it themselves stops trusting the
rest of the document.

## 7. What the process taught me

Three to five sentences, each about the *process* rather than the technology: requirements,
estimation, review, testing, documentation, handoff. What you learned about the framework
you happened to use is worth less than what you learned about how work gets finished.

## 8. What I would tell the version of me in Week 1

One paragraph. Write it to be read by a stranger, because it will be.

---

*Signed:* `<your name>`, `<date>`