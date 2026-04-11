# Deploying AI Helpdesk Assistant

## Netlify

See **[NETLIFY.md](./NETLIFY.md)** for `netlify.toml`, dashboard steps, and `HELP_DESK_USE_RULES_ONLY`.

## Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), import the project with **root directory** = repository root (where `package.json` lives).
3. Build command: `npm run build`, output: Next.js default.
4. **Environment variables**
   - `HELP_DESK_USE_RULES_ONLY=1`: recommended for **Hobby** tier (avoids large model download and long cold starts on the serverless function). The demo still behaves realistically using the keyword engine.
   - Omit it (or set to `0`) on a **Pro** plan or a **Node server** if you want Transformers.js zero-shot on the server (first request may be slow while weights cache).

5. Deploy. Set the live URL in your GitHub repository **Website** field for your portfolio.

## Docker / GPU training images

This Next.js app is separate from GPU training containers. For reproducible PyTorch + DeepSpeed images, see [../pytorch-deep-learning-containers/README.md](../pytorch-deep-learning-containers/README.md).

## Screenshots for README

Add PNGs under `docs/images/` (for example `helpdesk-landing.png`, `helpdesk-demo.png`) and link them from the root [README.md](../README.md) so visitors see the UI without cloning.
