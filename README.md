# PathMark Career & Strengths Quest

PathMark is an interactive career, personality, interest, and reasoning questionnaire designed for ages 10+, with context tailored for users in Nigeria and the United Kingdom.

## What It Assesses

Rather than presenting dozens of identical rating rows, PathMark splits the assessment into six chapters with different interaction mechanics:

1. **Personality Compass (Big Five)**: 5-point spectrum cards covering Openness, Conscientiousness, Extraversion, Agreeableness, and Emotional Stability.
2. **Interest Radar (RIASEC)**: Activity and scenario choices mapping Realistic, Investigative, Artistic, Social, Enterprising, and Conventional interests.
3. **Pattern Arena**: Visual SVG matrix and sequence puzzles testing rule recognition and rotation logic.
4. **Word & Number Lab**: Verbal analogies and practical numerical problems localized for Nigeria (₦ Naira) and the United Kingdom (£ Pounds), scaled by age band (`10-13`, `14-17`, and `18+`).
5. **Signal Tap Sprint**: Two short working-memory grid rounds with age-calibrated sequence length and timing.
6. **Work Style & Drivers**: A 10-token priority allocator across independence, teamwork, originality, security, and purpose.

## Regional & Age Adaptation

- **Ages 10 to 13**: Clear everyday vocabulary, concrete school and hobby scenarios, shorter memory sequences, and starter actions they can try immediately.
- **Ages 14 to 17**: Subject and pathway framing aligned with WAEC/JAMB in Nigeria and GCSE/A-Level/T-Level/Apprenticeships in the UK.
- **Ages 18+**: Workplace scenarios, university/degree apprenticeship/bootcamp entry routes, and early-career steps.

The reasoning exercises provide a practical guidance signal alongside personality and interests. They are not a clinical IQ test.

## Architecture & Cloudflare Hosting

- **Frontend**: React 19, TypeScript, Vite, self-hosted `@fontsource/fraunces` and `@fontsource/plus-jakarta-sans`.
- **Edge Runtime**: Cloudflare Workers with Static Assets (`single-page-application` routing) and `/api/health` endpoint with structured JSON logging and traces enabled in `wrangler.jsonc`.
- **Shareable Results**: Encodes completed scores into a URL-safe `?r=` parameter so results can be bookmarked or shared without requiring an account.

## Local Development & Verification

```bash
npm install
npm test
npm run build
npm run dev
```

To deploy to Cloudflare Workers:

```bash
npm run deploy
```
