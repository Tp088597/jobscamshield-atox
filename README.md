# Job-Scam Shield

Check a job or internship offer before you reply.

**Live app:** https://jobscamshield-atox.vercel.app

Paste a message or upload a screenshot. The app:
- gives a verdict (likely scam, suspicious, or no red flags found), never "safe"
- highlights the risky phrases and explains why, in English, Bahasa Malaysia, Simplified or Traditional Chinese
- tells you how to verify the sender (call back through the official number, check the email domain and SSM number)
- drafts a **fight-back kit**: questions for the recruiter, a police / NSRC (997) report draft, and a warning to share
- includes a **Spot the scam** quiz

## How it works
- `public/index.html`: the whole page (plain HTML/JS, no build step).
- `public/rules.js`: keyword rules (fees, like-and-share tasks, money mules, IC/bank requests, high pay, chat apps, links, warnings). They run in the browser, and they're the fallback if the AI is unavailable.
- `api/check.js`: one serverless function. It calls **Claude Sonnet 5.5** only, with thinking off, low effort, small output limits, input size caps, and per-IP and total call caps. Messages are not stored.

## Results
On 12 held-out **synthetic** messages written from police-reported scam patterns, keyword rules alone scored 83% and Claude + rules got 12 of 12, with no genuine messages flagged. Small synthetic set: a first check, not proof. Run it yourself with `npm run eval` (test messages are in `docs/testset.json`).

## Run locally
```
npm install
cp .env.example .env      # put your ANTHROPIC_API_KEY in .env
npm run dev               # http://127.0.0.1:3000
npm test                  # offline tests, no API calls
npm run eval              # accuracy test, costs about $0.10
```
