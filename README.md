# Deep learning portfolio monorepo

This repository brings together three strands of work: a **shippable web demo** (full-stack + lightweight ML on the server), a **curated training and inference lab** (Hugging Face, PyTorch, DeepSpeed), and **Docker images** for reproducible GPU environments.

If you only have a minute, start with the **featured project** and the **architecture** diagram below.

## Featured project: AI Helpdesk Assistant

**Next.js 14** helpdesk triage demo (Australian English UI): category, urgency, suggested reply, confidence-style scores, and next-step hints.

- **Live flow:** the browser calls **`POST /api/analyse`**, which runs **Transformers.js** zero-shot classification on the server, with a **keyword fallback** if the model path fails.
- **Docs:** [docs/helpdesk.md](docs/helpdesk.md) · [docs/DEPLOY.md](docs/DEPLOY.md) · [docs/NETLIFY.md](docs/NETLIFY.md) · [docs/BENCHMARKS.md](docs/BENCHMARKS.md)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (demo: `/demo`).

**Optional:** add screenshots under `docs/images/` and link them here for recruiters.

## Training and inference lab

Notebooks, configs, and guides for fine-tuning, alignment (DPO/GRPO), quantisation, and inference patterns.

- **Index and “start here” path:** [training/README.md](training/README.md)
- **Attribution:** most notebook material is **tutorial-style** and traces to public courses/repos (notably Philipp Schmid’s Hugging Face / PyTorch learning materials). Treat this folder as a **curated study lab**, not a claim of authorship for every notebook.

## Containers (MLOps)

| Location | Role |
| --- | --- |
| [pytorch-deep-learning-containers/](pytorch-deep-learning-containers/) | **Canonical** PyTorch **2.0.1** + CUDA **11.8** + Transformers **4.30.2** + DeepSpeed **0.9.5** image, Makefile, `validate_env.py`. CI: [.github/workflows/docker-build.yml](.github/workflows/docker-build.yml) (build only; base image is large). |
| [container/](container/) | **Legacy / alternate** NGC-style Dockerfile and notes — see [container/README.md](container/README.md) for relationship |

## Architecture (repo-wide)

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for a diagram of how the pieces fit together.

## Repository layout (short)

```
app/                 # Next.js App Router (Helpdesk)
components/        # UI components
lib/                 # API logic, analysers, types
netlify.toml         # Netlify build + Next.js adapter
docs/                # Portfolio docs (helpdesk, deploy, Netlify, architecture)
training/            # Notebooks & scripts (curated lab)
inference/           # Inference write-ups
container/           # Legacy NGC-oriented Docker context
pytorch-deep-learning-containers/   # Primary HF + PyTorch + DeepSpeed image
```

## Licence

See [LICENSE](LICENSE). Respect upstream licences for third-party tutorial content bundled under `training/` and `inference/`.
