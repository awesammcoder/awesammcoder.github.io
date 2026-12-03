# devstudiolabs demo chat (Cloudflare Worker)

Backend for the chat box on devstudiolabs.com (`#business` and `#/for/<industry>`):

- **Demo receptionist**: three fictional businesses (real estate, clinic, plumber) with simulated `check_availability` / `book_slot` / `capture_lead` tools. Nothing is really booked or sent.
- **Ask about my work**: answers only from `https://devstudiolabs.com/facts.json`, which the site build generates from the same data the pages show (no dates, no LinkedIn, anonymized startup role).

Model: Claude Haiku 5.5, effort `low`, replies capped at 1,024 tokens, prompt cached.

## Guardrails

| What | Where |
|---|---|
| Only devstudiolabs.com may call it | `ALLOWED_ORIGINS` (CORS + origin check) |
| Bot check once per visitor, then a signed 1-hour session | Cloudflare Turnstile + `SESSION_SECRET` |
| 20 messages per visitor per hour (salted IP hash, IP never stored) | `HOURLY_LIMIT`, table `visitor_hour` |
| 10 visitor messages per chat, 500 characters each | `src/index.ts` (`MAX_TURNS`, `MAX_USER_CHARS`) |
| $1/day and $10/month hard caps, from real token usage | `DAILY_CAP_USD`, `MONTHLY_CAP_USD`, table `usage_day` |
| Questions logged without names, emails or phone numbers; no answers, no IPs | table `questions` |

## One-time setup

1. **Anthropic API key**: console.anthropic.com → API keys (needs prepaid credit; your Claude subscription doesn't cover API use). Also set a monthly spend limit there as a second safety net.
2. **Turnstile**: Cloudflare dashboard → Turnstile → Add widget → hostname `devstudiolabs.com`, mode *Managed*. Copy the site key and the secret key.
3. From this folder:

   ```bash
   npx wrangler login
   npx wrangler d1 create devstudiolabs-demo-chat   # paste the database_id into wrangler.jsonc
   npm run db:init:remote
   npx wrangler secret put ANTHROPIC_API_KEY
   npx wrangler secret put TURNSTILE_SECRET
   npx wrangler secret put SESSION_SECRET            # any long random string, e.g. `openssl rand -hex 32`
   npm run deploy                                    # also creates demo.devstudiolabs.com
   ```

4. Put the Turnstile **site key** in `src/constants/config.ts` (`DEMO_CHAT.turnstileSiteKey`) and deploy the site. The chat box stays hidden until this key is set.

## Useful commands

```bash
# What visitors ask (most recent first)
npx wrangler d1 execute devstudiolabs-demo-chat --remote --command "SELECT ts, mode, business, lang, text FROM questions ORDER BY id DESC LIMIT 50"

# Spend per day
npx wrangler d1 execute devstudiolabs-demo-chat --remote --command "SELECT * FROM usage_day ORDER BY day DESC LIMIT 31"
```

To change the caps, edit `vars` in `wrangler.jsonc` and run `npm run deploy`.

## Local testing (no API calls, no cost)

`.dev.vars` (git-ignored) points the Worker at `test/mock-anthropic.mjs` and uses Cloudflare's always-pass Turnstile test keys:

```
ANTHROPIC_API_KEY=test-not-a-real-key
TURNSTILE_SECRET=1x0000000000000000000000000000000AA
SESSION_SECRET=local-dev-secret
ANTHROPIC_BASE_URL=http://127.0.0.1:41070
ALLOWED_ORIGINS=http://127.0.0.1:41061
FACTS_URL=http://127.0.0.1:41061/facts.json
```

```bash
npm run db:init:local
node test/mock-anthropic.mjs &           # fake Messages API on :41070
npm run dev &                            # Worker on :8787
# site: VITE_DEMO_CHAT_URL=http://127.0.0.1:8787/api/chat VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build && npx vite preview --port 41061
```
