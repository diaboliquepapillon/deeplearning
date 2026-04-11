# Container (legacy NGC-oriented context)

**Canonical training image for this repo:** use **[../pytorch-deep-learning-containers/](../pytorch-deep-learning-containers/)** (PyTorch 2.0.1, CUDA 11.8, Transformers 4.30.2, DeepSpeed 0.9.5, `Makefile`, `validate_env.py`, and polished operator docs).

This **`container/`** directory keeps an **alternate** Dockerfile based on **NVIDIA NGC** (`nvcr.io/nvidia/pytorch:22.12-py3`) with pinned pip installs. It is useful if you explicitly want the NGC stack; for new work and portfolio storytelling, prefer **`pytorch-deep-learning-containers/`** so there is a single, documented path.

## Quick build (this Dockerfile)

Run from **`container/`** (not the repo root):

```bash
cd container
docker build -t philschmi/huggingface-pytorch:2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8 -t philschmi/huggingface-pytorch:latest -f Dockerfile .
```

Mount projects at **`/workspace`** to match the rest of this repository’s docs (this NGC image may use a different default `WORKDIR`; check the Dockerfile if unsure).

## Why two container folders?

| Folder | Base | Best for |
| --- | --- | --- |
| `pytorch-deep-learning-containers/` | `pytorch/pytorch:2.0.1-cuda11.8-cudnn8-devel` | Reproducible HF + DeepSpeed, validation script, Makefile |
| `container/` | NGC PyTorch 22.12 | Teams already standardised on NGC images |

See [../pytorch-deep-learning-containers/README.md](../pytorch-deep-learning-containers/README.md) for run flags (`--gpus`, `--ipc=host`, `--user`, volumes), troubleshooting, and deriving your own image **without** `sudo` in `Dockerfile` examples.
