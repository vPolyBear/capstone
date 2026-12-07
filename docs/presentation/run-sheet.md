# Run Sheet — 30-Minute Capstone Talk

Copy this file into your repository as `docs/presentation/run-sheet.md` and fill it in.
The run sheet is the contract with the clock. Minutes must sum to 30:00 or less.

## Rules
- Ten sections. Do not add an eleventh; cut instead.
- Every section gets a **key line** — the one sentence you must say even if you are behind.
- Every section gets a **cut-if-behind** marker: `KEEP` (never cut) or `CUT` (first to go).
- Questions get at least 3:00. If they do not, you have planned to be interrupted.

---

| # | Section | Min | Cum | Slides | Key line | Behind? |
|---|---|---:|---:|---|---|---|
| 1 |  Title + What is Stress Manager | 1.5 | 1:30 | 1–2 | "Stress Manager provides tools to help a stressed individual de-stress and understand their stress; it doesn’t provide complex tools or claim to cure anyone." | KEEP |
| 2 | The Problem + Who Stress Manager is for | 3.0 | 4:30 | 3–5 | "This system will remove the problem of needing to download multiple apps to write, understand, and release stress and it will remove the struggle of trying to figure out the root of a stressor and mend it, without aid." | KEEP |
| 3 | Scope: committed vs. cut | 2.5 | 7:00 | 6–7 | "Total Functional Requirements was 19 while the Total Committed To Must Requirements was 16 and I Shipped All 16 of these." | KEEP |
| 4 | Architecture pictures and The Data Model | 3.0 | 10:00 | 8–9 | "3 diagrams, Context shows the outside interaction link, Container shows the overall struture for how the containers link and communicate, and Component highlights each of the main features" | KEEP |
| 5 | Two decisions that mattered | 3.0 | 13:00 | 10–12 | "ADR-0002: Relational database that is easier for me to store and retrieve simple data locally. Works with Expo/ React Native." | CUT ADR-0004 |
| 6 | Live demo | 7.0 | 20:00 | 13 | "Each of the MUST functional requirements are essentially fulfilled through each of the pages you'll see." | KEEP |
| 7 | Verification | 1.5 | 21:30 | 14–16 | "There were 85 Total tests and 84 of them passed 1 was skipped because the hostile dataset test wasn't checked to be active." | KEEP |
| 8 | Defect + What did not get done | 3.5 | 25:00 | 17 | "Everything got done except for getting the AI Analysis to produce a response within 25 seconds." | KEEP |
| 9 | Honest Hours + Next 240 hours | 1.5 | 26:30 | 18 | "I under-estimated just how much work was needed weekly in order to complete each Milestone." | CUT |
| 10 | Questions | 3.5 | 30:00 | 19–20 | — | KEEP |
| | **Total** | **30.0** | **30:00** | 20 | | |

---

## Template

| # | Section | Min | Cum | Slides | Key line (say this even if behind) | Behind? |
|---|---|---:|---:|---|---|---|
| 1 | Hook + what it is | | | | | KEEP |
| 2 | Problem + user | | | | | KEEP |
| 3 | Scope: committed vs. cut | | | | | KEEP |
| 4 | Architecture picture | | | | | KEEP |
| 5 | The two decisions that mattered | | | | | CUT one |
| 6 | Live demo | | | | | KEEP |
| 7 | Evidence: tests, defects, hours | | | | | KEEP |
| 8 | What did not get done | | | | | KEEP |
| 9 | Lessons / next 240 hours | | | | | CUT |
| 10 | Questions | | | | | KEEP |
| | **Total** | | | | | |

---

## Worked example — PantryPilot (the book's running example; yours will differ)

| # | Section | Min | Cum | Slides | Key line | Behind? |
|---|---|---:|---:|---|---|---|
| 1 | Hook + what it is | 1.5 | 1:30 | 1–2 | "PantryPilot tells a four-person household what food is about to spoil and what they can cook from it tonight." | KEEP |
| 2 | Problem + user | 3.0 | 4:30 | 3–5 | "My four roommates threw out $38 of food in one logged month; nobody knew what was in the fridge." | KEEP |
| 3 | Scope: committed vs. cut | 2.5 | 7:00 | 6–7 | "Twenty-two functional requirements; I committed to fourteen MUSTs and shipped thirteen." | KEEP |
| 4 | Architecture picture | 3.0 | 10:00 | 8–9 | "Three components: web client, API, SQLite store — plus one outside dependency I do not control." | KEEP |
| 5 | Two decisions that mattered | 3.0 | 13:00 | 10–12 | "ADR-0003: I cache barcode lookups for 30 days because the free tier is rate-limited." | CUT ADR-0005 |
| 6 | Live demo | 7.0 | 20:00 | 13 | "Watch it satisfy FR-07, FR-09, and NFR-02 in one pass." | KEEP |
| 7 | Evidence | 3.5 | 23:30 | 14–16 | "Forty-seven tests, forty-four green, three skipped — and here is why those three are skipped." | KEEP |
| 8 | What did not get done | 1.5 | 25:00 | 17 | "Shared households across accounts is unbuilt. It needed the auth model I deliberately deferred in Week 5." | KEEP |
| 9 | Lessons / next 240 hours | 1.5 | 26:30 | 18 | "I under-estimated integration by 40 percent, and my hours log shows exactly where." | CUT |
| 10 | Questions | 3.5 | 30:00 | 19–20 | — | KEEP |
| | **Total** | **30.0** | **30:00** | 20 | | |

---
