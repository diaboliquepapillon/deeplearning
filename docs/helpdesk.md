# AI Helpdesk Assistant (featured project)

A portfolio **Next.js 14** app that triages helpdesk-style tickets: predicted category, urgency, suggested reply, confidence-style scores, and a recommended next step. UI copy uses **Australian English** (`lang="en-AU"`).

## Design

Visual direction follows ideas from [Impeccable](https://github.com/pbakaus/impeccable) (distinctive typography instead of generic Inter, warm tinted neutrals, restrained teal accent, less nested “card soup”, purposeful motion with `prefers-reduced-motion` support).

## Architecture

```mermaid
flowchart LR
  browser[Browser_demo]
  api[Next_API_analyse]
  ml[Transformers_js_zero_shot]
  rules[Keyword_fallback]
  browser -->|POST_JSON| api
  api --> ml
  ml -->|on_failure| rules
```

- **`POST /api/analyse`** — [`app/api/analyse/route.ts`](../app/api/analyse/route.ts) runs inference on the server.
- **Default path:** [Transformers.js](https://github.com/xenova/transformers.js) zero-shot classification (`Xenova/mobilebert-uncased-mnli`) over the fixed ticket category labels.
- **Fallback:** keyword rules in [`lib/rule-based-analyser.ts`](../lib/rule-based-analyser.ts) if the model fails to load or errors.
- **Rules-only mode:** set `HELP_DESK_USE_RULES_ONLY=1` (useful for tight serverless limits or CI).
- **Performance:** the server reuses a single Transformers.js pipeline per process; long tickets are truncated before the model (see `MAX_TICKET_CHARS_FOR_MODEL` in `lib/ml-analyser.ts`). Benchmarks: [BENCHMARKS.md](./BENCHMARKS.md).

Shared templates and urgency heuristics live in [`lib/analysis-shared.ts`](../lib/analysis-shared.ts).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and the demo at `/demo`.

## Deploy

- **Netlify:** [NETLIFY.md](./NETLIFY.md) (this repo includes `netlify.toml` + `@netlify/plugin-nextjs`).
- **Vercel / other:** [DEPLOY.md](./DEPLOY.md).

## Key files

| Path | Role |
| --- | --- |
| `app/page.tsx` | Landing |
| `app/demo/page.tsx` | Interactive demo |
| `app/api/analyse/route.ts` | API route |
| `lib/ml-analyser.ts` | Zero-shot category |
| `lib/rule-based-analyser.ts` | Keyword category |
| `lib/analysis-shared.ts` | Urgency + reply templates |
| `lib/types.ts` | Shared TypeScript types |

## Next steps (heavier ML)

- Swap the API implementation for a **FastAPI** + PyTorch / HF `pipeline` service (same JSON shape).
- Add logging, rate limits, and auth for production.
