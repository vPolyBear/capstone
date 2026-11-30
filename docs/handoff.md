# Handoff Guide — Stress Manager

## 0. Thirty-second orientation

- **What it is:** An app that provides an outlite someone can use to learn, lessen, and live better with their stress.
- **Who uses it:** Stress individuals such as college students
- **Status as of 2026-11-29:** Shipped, version v1.0.0
- **Deployed at:** Not deployed — runs locally; see docs/deployment.md
- **Start here:** `README.md` to run it, `docs/architecture.md` to understand it, this file to take it over.

## 1. Day one — get it running (target: under 30 minutes)

| Step | Command | Expected result | If it fails |
|---|---|---|---|
| 1 | `git clone https://github.com/vPolyBear/capstone.git capstone` then `cd capstone` then `cd mobile`  | Repository is cloned successfully and your are in the mobile directory | Check your internet, the repository link, and the clone results  |
| 2 | `./script/setup` | ends with `Setup complete. Run ./script/start to open the app` | Check Node.js, the internet, and review the error message. |
| 3 | `cp .env.example .env` then `notepad .env` adding in your own URL and ANON Key from Supabase | `.env` filled from `.env.example` | Check the Supabase Dashboard for the proper URL and ANON Key, checking for no extra characters or white spaces. |
| 4 | `./script/start` | Expo Go displays a QR code | Check that the .env has the proper credentials or try npx expo start --go --tunnel --clear then again npx expo start --tunnel |
| 5 | `./script/smoke-test` | SMOKE PASS: SQLite database verified | Check that database path and the .env has the proper credentials |

## 2. Accounts, keys, and who pays for what

| Thing | Where it lives | Currently owned by | Cost | Rotation / transfer step |
|---|---|---|---|---|
| Source repository | Github: https://github.com/vPolyBear/capstone.git | Katherine Spencer | Free tier | Transfer ownership, then re-add CI secrets |
| Deploy target | Runs locally through Expo there is no public app hosting, but later production deployment is possible through EAS. Though Supabase hosts the sendAnalysis Edge Function | Katherine Spencer | Free tier | Transfer access to the Supabase project or create a new Supabase project with the required configuration |
| Database | Local SQLite database, StressManagement.db | Individuals who use the app, the database is on their phone locally | Free | No backups wanted as nothing is intended to be saved so when the app is deleted so is the data |
| `EXPO_PUBLIC_SUPABASE_URL` & `EXPO_PUBLIC_SUPABASE_ANON_KEY` | host secret store + `.env` | Katherine Spencer | Free Tier | Get a new URL and Anon Key for the project from Supabase then update the .env with that and test that the app still works |
| `GOOGLE_API_KEY` | Supabase Edge Function Secret | Katherine Spencer | usage-based; free tier | Create a new Google API key update the secret in Supabase with the new key then test that it still works with the replacement key |

> Every row with a person's name in it is a liability. Before this project is
> truly handed off, every one of those names must change.

## 3. Landmines — things that will bite you

1. **Expo Go keeps crashing.** Actually: An out of date dependency or poor internet. Do: Run `npx expo install --check` then `npx expo install` then close out and create a new terminal.
2. **AI Analysis is taking a while.** Actually: Gemini AI API is just taking longer to provide bake a response. Do: Wait for a few minutes or re-run the app with `npx expo start --tunnel`.
3. **AI Analysis keeps providing the fallback response.** Actually: Supabase or Gemini AI API are getting to many requests or the AI just took longer than it should or something along the way sent data in the wrong format. Do: Wait for a few minutes then try again, accept the fallback response, or check the Supbase Edge Functions logs.
4. **The app can't connect to Supabase.** Actually: The .env variables are missing or are wrong. Do: Check the .env for the correct URL and Anon Key.
5. **The AI Analysis alway only returns back the fallback response.** Actually: The sendAnalysis Edge Function's code is missing. Do: Copy the exact code from `mobile\supabase\functions\sendAnalysis\index.ts` then add it into the sendAnalysis Edge Function.

## 4. Known defects and deferred work

Pull the live list from the issue tracker; this is the shape of it as of 2026-11-29.

| ID | Severity | Summary | Why it is still open |
|---|---|---|---|
| DEF-001 | S3 | AI Analysis isn't able to response back within twenty five seconds | There hasn't been a found way that worked to improve the response timing and the timing isn't that crucial to the apps functionality to improve the timing |
| DEF-002 | S3 | The toast after the AI Analysis fails is dependent on the AI Analysis' timing so it takes longer than 30 seconds if the AI Analysis does so | There hasn't been a found way that worked to improve the response timing for the AI Analysis so the toast appears later though the timing isn't that crucial as there is still a toast that appears instantly when the fallback response is shown |
| DEF-003 | S3 | The predetermined fallback response after the AI Analysis fails is dependent on the AI Analysis' timing so it takes longer than 30 seconds if the AI Analysis does so | There hasn't been a found way that worked to improve the response timing for the AI Analysis so the toast appears later though the timing isn't that crucial as there is still a toast that appears instantly when the fallback response is shown |

## 5. AI dependencies (delete only if there are none)

- **Where the system calls a model:** AI Analysis feature → `mobile\supabase\functions\sendAnalysis\index.ts`
- **Model pinned to:** `Google Gemini:gemini-3.8-flash`, set via `GOOGLE_API_KEY`
- **Prompts live in:** `mobile\supabase\functions\sendAnalysis\index.ts` — they are code; change them through review.
- **Behavior you must NOT assume is stable:** AI response such as suggestion based explanations and activity suggestitions and how they are written and how long it takes for them to respond.
- **If the model is retired or the key is revoked:** The AI Analysis predetermined fallback response.
- **Cost owner and budget alarm:** Project maintainer, free tier only
- **Evaluation to re-run after any model change:** ./script/test and then also test the AI Analysis feature with the different prompt options and types.

## 6. What only I know (bus-factor register)

| Knowledge | Consequence if lost | Now written down at |
|---|---|---|
| How to connect the Supabase and Google Gemini to the app | The app can't send a request to get AI Analysis | README.md Sections 5 and 9 |
| How to have the correct sendAnalysis Edge Function | The app can't send a request to get AI Analysis | README.md Section 9 |
| How to install, configure, run, and test the app | The app can't run or it breaks | README.md Sections 4-7 |

## 7. If nobody picks this up

If noboday takes over the project then it wouldn't be updated and the dependency may go out of date. The data is stored locally so it a user wants their data they should find their own way to retrieve it before deleting the app. The accounts remain with the current owner until transferred or until the service is no longer available. The current project owner currently Katherine Spencer will add in a deprecation notice into the README.md.

Put this Deprecation Notice in the `README.md`:
This Stress Managar app is now no longer maintained so the app may no longer work or be available, please save any information you don't want to get lost somewhere else.

---

**Maintainer of record:** Katherine Spencer · **Handoff date:** 2026-11-29 · **This file last verified against a real run on:** 2026-11-29