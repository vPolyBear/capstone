Who is this for, and did you talk to any of them?
- This app is for stressed individuals such as college students, individuals who need a little bit of extra help and aid.

What was the hardest technical problem, and how did it end?
- The hardest techinal problem was trying to fix the AI Analysis response timing, it contuinally likes to take over 25 seconds and I spent a lot of time trying to figure it out. Though it ended up needing to be an open accepted defect.

Why this stack? What would you pick if you started today?
- I chose to use Expo/ React Native, with Expo SQLite, Supabase Edge Functions, and Gemini AI API. I would pick this stack again if I started today because they worked out really well together.

What happens when your third-party dependency is down or rate-limits you?
- What happens when my third-party dependency is down or rate-limits you is that a predetermined fallback appears for my AI Analysis.

How do you know it works? Show me a test that fails if I break something.
- I run the automated tests and check that they pass and any of the tests will fail if you break something such as the Activities.test.js screens if you change the name to a different unexpected name. 

What is the worst code in the repository, and why is it still there?
- The worst code in the repository is in the analysis.tsx because it's not as though it is bad but that it is lengthy and complex.

What did you cut, and how did you decide?
-  User accounts, predicting the stressed individuals stress, a special therapist view, tracking and pulling sleep data from a watch, and so on.

How much of this did an AI write, and what did you verify?
- The AI generally generated the tests, seeded data, scripts, some error handling, and in some places where I ocsionallly got stuck. I verified the code by thoroughly reading through it and then researching anything that I didn't know or got confused about. I also ran the app and tested the app to ensure everything worked properly.

Where do the secrets live, and what is your privacy exposure?
- The secrets live in the .env file and then the .gitignore, so that no secrets go in the repository.

If I hired someone Monday to take this over, what do they hit first?
- If I hired someone Monday to take this over what they would hit first would be trying to fix the AI Analysis to take less time so it would fail less.