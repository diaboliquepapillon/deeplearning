# Deploy on Netlify

This repo is a **Next.js 14** app (App Router) with a server route `POST /api/analyse`. Netlify uses the **OpenNext** adapter via [`@netlify/plugin-nextjs`](https://www.npmjs.com/package/@netlify/plugin-nextjs).

## Files in this repo

| File | Purpose |
| --- | --- |
| [`netlify.toml`](../netlify.toml) | Build command, `publish = ".next"`, Node 20, Netlify Next plugin |
| [`package.json`](../package.json) | `@netlify/plugin-nextjs` in `devDependencies` (pins adapter for reproducible builds) |

## Connect the site (dashboard)

1. Sign in at [Netlify](https://app.netlify.com).
2. **Add new site** → **Import an existing project** → choose **GitHub** and select `deeplearning` (or your fork).
3. Netlify should **auto-detect Next.js**. Confirm settings match `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node:** 20 (from `[build.environment]` in `netlify.toml`)
4. **Environment variables** (Site settings → Environment variables):

   | Variable | Suggested value | Why |
   | --- | --- | --- |
   | `HELP_DESK_USE_RULES_ONLY` | `1` | **Recommended on Free tier:** avoids downloading Transformers.js weights inside short-lived serverless invocations and reduces cold-start failures/timeouts. |
   | `HELP_DESK_USE_RULES_ONLY` | *(unset or `0`)* | Enables zero-shot ML on the server; may need a **longer function timeout** (paid plans) and larger bundle. |

5. Deploy. Open the production URL and test `/` and `/demo`.

## CLI (optional)

```bash
npm install -g netlify-cli
cd /path/to/deeplearning
netlify login
netlify init    # link site
netlify dev     # local dev with Netlify primitives
```

## Troubleshooting

- **Build fails on native / ONNX modules:** set `HELP_DESK_USE_RULES_ONLY=1` so `/api/analyse` uses the keyword engine only.
- **`/api/analyse` times out:** same as above, or upgrade Netlify plan for longer function duration.
- **Wrong Node version:** `netlify.toml` sets `NODE_VERSION = "20"`; override in the dashboard only if you know you need another version.

See also [DEPLOY.md](./DEPLOY.md) (Vercel) for the same app’s environment variable story.
