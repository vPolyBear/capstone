# Demo Script

## Header — fill this before you write a single step

```
Demo target:      local ->  URL: Expo Go on iPhone, scan the QR code generated
Account used:     None, there are not accounts or sign ins needed
Seed command:     ./script/start as the seeded development data is automatically inputted when the app is started
Reset command:    Delete the Expo Go and redownload it to reset the data 
Network needed:   yes   Third-party calls during demo: __Gemini AI API called for the AI Analysis__
Time budget:      __7__ minutes    Fallback recording: docs/presentation/demo-fallback.mp4
```

Rules that are not optional:
- **Seeded, deterministic data.** No typing a paragraph into a form on stage.
- **Placeholder credentials only.** `demo@example.invalid` and a seed-script password. Never a real key.
- **Every step names the requirement it satisfies.** That is the whole point of demoing.
- **A reset command** that puts the system back so you can run the demo twice.
- **A recorded fallback** that plays with the wifi off.

---

## Step table

| # | Do exactly this | Expect exactly this | Sec | Satisfies | If it fails |
|---|---|---|---:|---|---|
| 1 | Have the Expo Go app already prepared and loaded with the Home screen present | The Home page present and visible in its whole self | 5 | NFR-REL-01 | Reload the app and restart |
| 2 | Open the Check In Page, enter in 3 of the first required Check Ins, show how if you don't click one the message that pops up, then enter in the last required one, and submit the check in. | The Check In page is present and visible in its whole self and the 4 main required check ins successfully submitted and both the warning and success message appear | 30 | FR-QUES-01 | Ensure all the required Check Ins were entered in |
| 3 | Then go to the Overview Page and show how the Check In populated the Overview Required Charts by scrolling and showing how each Check In question gets its own graph | The Overview Page Required Charts have the most recently added data and each graph appears properly | 55 | FR-OVER-01 | Ensure to fully re-entered in a new Check in |
| 4 | Then go to the Journal Page,show the page, click write an entry, then submit the entry, go to main journal page show it present on the page, then click into it to show it, click out of it then click edit to show it being editted and submit the edit | The Journal Entry updates according to what was done to it and is visible in every instance of it | 30 | FR-JOU-01 & FR-JOU-02 | Re-enter in another entry |
| 5 | Then go to the Destressing Activities Page, click into each section one by one, stating what the activity is, playing it for a few seconds, then switching to the next activity in the section, then going to the next section | Each activity appears, plays, and stops when it is clicked on or out of | 110 | FR-ACT-01 | Go back in and out of the activity selected |
| 6 | Then go to the AI Analysis page, show the options and types by first clicking on the prompt options, clicking Both, then click on the prompt types and clicking the First one, then select the Check In button, a Duration, then Click the Generate button (to show that still need journal entry clicked on), Then Click Journal Entry button, then click on the Generate button, and view the Analysis response when it loads | The AI Analysis response loads properly | 100 | FR-AIA-01 & FR-AIA-04 | Wait a for a few second then reclick the prompts and try generating the analysis again |

**Total: 5:30 of a 7:00 budget.** The 1 minute 30 seconds of slack for slow page loads or a talk that runs over.

---

## The failure protocol

Decide these now, in writing, while you are calm.

1. **One retry, maximum.** If a step fails twice, you are done improvising.
2. **Say the sentence out loud:** "That's a defect — DEF-041 in my log. Here's the recording."
3. **Cut to the fallback** at the timestamp written next to that step. Keep talking over it.
4. **Never debug on stage.** Never open a terminal to "just check something."
5. **Never apologize twice.** Name it once, show the evidence, move.

A demo that fails and is recovered in fifteen seconds costs you almost nothing.
A demo that fails and is debugged for four minutes costs you the rest of the talk.