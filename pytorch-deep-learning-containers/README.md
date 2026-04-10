# PyTorch Deep Learning Containers (Hugging Face + DeepSpeed)

Production-oriented Docker tooling for a **PyTorch 2.0.1** training environment with **CUDA 11.8**, **Transformers 4.30.2**, and **DeepSpeed 0.9.5**. Use it as an interactive GPU shell, a validation image, or a **base image** for your own Dockerfiles.

## Supported images

| Image | Description |
| --- | --- |
| `philschmi/huggingface-pytorch:2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8` | Fully pinned tag (reproducible) |
| `philschmi/huggingface-pytorch:latest` | Rolling alias for the same Dockerfile |

## Version matrix

| Component | Version | Notes |
| --- | --- | --- |
| Base image | `pytorch/pytorch:2.0.1-cuda11.8-cudnn8-devel` | Supplies **torch** + CUDA **11.8** + dev toolchain (helps DeepSpeed extensions) |
| PyTorch | **2.0.1** | Reported inside the container as `2.0.1` or `2.0.1+cu118` |
| Transformers | **4.30.2** | Installed via `requirements.txt` |
| DeepSpeed | **0.9.5** | Installed via `requirements.txt` |
| Python | From base image | Matches upstream `pytorch/pytorch:2.0.1-cuda11.8-cudnn8-devel` |

**Important:** `torch` is **not** reinstalled from plain PyPI in this image (that can accidentally pull a CPU-only build). Versions are anchored by the official PyTorch Docker base + pinned `transformers` / `deepspeed`.

## Prerequisites: Docker CLI

The Makefile and docs assume the **`docker` command** is available in your shell.

- **macOS:** Install **[Docker Desktop for Mac](https://docs.docker.com/desktop/install/mac-install/)**, open the app so the daemon is running, then check:
  ```bash
  docker version
  ```
  If you see `command not found`, Docker Desktop is not installed or not on your `PATH` (reopen the terminal after install).

- **Linux:** Install [Docker Engine](https://docs.docker.com/engine/install/) for your distribution.

**Note (macOS / Apple Silicon):** This image targets **CUDA on Linux (typically `amd64`)**. You can often **build** and run **CPU-only** checks locally for experimentation; **NVIDIA GPU passthrough** (`--gpus`) is not available on Mac the way it is on Linux. For serious GPU training, use a **Linux machine or cloud VM** with an NVIDIA GPU.

## Prerequisites (GPU)

- A recent **NVIDIA driver** on the host compatible with CUDA 11.8 user-space components shipped in the image.
- **[NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/install-guide.html)** so `docker run --gpus …` works.
- Docker Engine with the NVIDIA runtime configured (Linux is the primary target).

CPU-only hosts can still **build** the image and run **CPU** checks; GPU-specific flags will not apply.

## Project structure

```
pytorch-deep-learning-containers/
├── Dockerfile           # Image definition
├── requirements.txt     # Pins transformers + deepspeed (torch from base)
├── .dockerignore        # Keeps build context small
├── Makefile             # Common docker workflows
├── validate_env.py      # Version + CUDA checks
├── example_train.py     # Minimal tensor sanity script
└── README.md
```

## Build the Docker image

From this directory:

```bash
docker build -t philschmi/huggingface-pytorch:2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8 -t philschmi/huggingface-pytorch:latest -f Dockerfile .
```

Equivalent:

```bash
make build
```

## Run the Docker image

Interactive shell (GPU):

```bash
docker run --gpus all -it --rm philschmi/huggingface-pytorch:latest
```

Equivalent:

```bash
make run
# or
make shell
```

## Pull the Docker image

```bash
docker pull philschmi/huggingface-pytorch:latest
```

```bash
make pull
```

## Push the Docker image

Authenticate, then push both tags:

```bash
docker login
docker push philschmi/huggingface-pytorch:2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8
docker push philschmi/huggingface-pytorch:latest
```

```bash
make push
```

Replace `philschmi` with your Docker Hub (or registry) namespace when publishing your own builds.

## Validate the environment

After building locally:

```bash
make validate
```

This runs `validate_env.py` inside the container with GPU access. On a machine **without** a GPU / NVIDIA runtime, use:

```bash
make validate-cpu
```

Expect a **WARN** if CUDA is not visible; package version checks should still **PASS**.

## Run PyTorch scripts

Typical pattern: mount your code at **`/workspace`** (same as `WORKDIR` in the Dockerfile), run as your host user to avoid root-owned files, enable shared memory for DataLoader / distributed workloads, and use `--init` for proper signal handling:

```bash
docker run --rm -it --init \
  --gpus=all \
  --ipc=host \
  --user="$(id -u):$(id -g)" \
  --volume="$PWD:/workspace" \
  philschmi/huggingface-pytorch:latest python train.py --foo bar
```

Example using the bundled placeholder:

```bash
docker run --rm -it --init \
  --gpus=all \
  --ipc=host \
  --user="$(id -u):$(id -g)" \
  --volume="$PWD:/workspace" \
  philschmi/huggingface-pytorch:latest python example_train.py --foo bar
```

### What these flags do

| Flag | Purpose |
| --- | --- |
| `--gpus=all` | Exposes all host GPUs to the container via the NVIDIA Container Toolkit. |
| `--ipc=host` | Uses the host IPC namespace; increases shared memory and can prevent **DataLoader** / multi-process crashes when default `/dev/shm` is small. |
| `--volume="$PWD:/workspace"` | Mounts your project directory into the container at **`/workspace`**, matching the image `WORKDIR`. |
| `--user="$(id -u):$(id -g)"` | Runs the process as your host UID/GID so files written to the bind mount are not owned by root. |
| `--init` | Runs a minimal init (e.g. **tini**) as PID 1 to reap zombie processes (helpful for multi-process Python). |

## Deriving your own images

Use the pinned tag as `FROM` and install only what you need:

```dockerfile
FROM philschmi/huggingface-pytorch:2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8

# Ubuntu 22.04+: prefer libgl1 over deprecated libgl1-mesa-glx for OpenCV GUI stacks
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      libgl1 \
      libglib2.0-0 \
 && rm -rf /var/lib/apt/lists/*

RUN pip install --no-cache-dir opencv-python==4.8.1.78
```

For **headless** CV workloads, consider `opencv-python-headless` instead to avoid extra system libraries.

## Makefile reference

| Target | Description |
| --- | --- |
| `make check-docker` | Exits with install hints if `docker` is missing |
| `make build` | Build with pinned + `latest` tags |
| `make build-latest` | Alias for `build` |
| `make run` / `make shell` | Interactive GPU container |
| `make validate` | Run `validate_env.py` with `--gpus all` |
| `make validate-cpu` | Same without GPU flags |
| `make pull` | Pull pinned tag and `latest` |
| `make push` | Push both tags (run `docker login` first) |

Override registry coordinates:

```bash
make build IMAGE=myuser/huggingface-pytorch
```

## Troubleshooting

- **`make: docker: No such file or directory` (or `command not found: docker`)**  
  Install and start **Docker Desktop** (macOS) or **Docker Engine** (Linux), then run `docker version`. You must be in `pytorch-deep-learning-containers` only once: if your prompt already ends with `pytorch-deep-learning-containers`, do not `cd pytorch-deep-learning-containers` again.

- **`docker: Error response from daemon: could not select device driver "" with capabilities: [[gpu]]`**  
  Install and configure the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/install-guide.html); restart Docker.

- **`torch.cuda.is_available()` is False inside the container**  
  Confirm you passed `--gpus all` (or a specific device), host drivers load `nvidia-smi`, and the container image matches GPU capability.

- **DeepSpeed compile / extension errors**  
  This image uses the **devel** CUDA base so compilers are present. If you customize the image, avoid removing build tools until extensions build successfully.

- **Permission errors on bind-mounted `/workspace`**  
  Use `--user="$(id -u):$(id -g)"` as in the examples, or `chown` the directory on the host.

- **Out of shared memory / DataLoader workers dying**  
  Add `--ipc=host` or increase `--shm-size` (e.g. `--shm-size=8g`).

## Assumptions

- Primary target is **Linux** with NVIDIA GPUs and the NVIDIA container runtime.
- Image tags use the **`philschmi`** namespace as a reference; change when publishing under your account.
- `latest` tracks this Dockerfile only; for reproducible science, **pin the full version tag**.

## First commands to run

Requires [Docker](https://docs.docker.com/get-docker/) installed and running on your machine.

```bash
cd pytorch-deep-learning-containers
make build
make validate-cpu
# on a GPU machine:
make validate
make run
```

---

## Future improvements

- **Multiple variants**: e.g. runtime-only base (smaller), cu121 line, or NGC-based mirrors.
- **CI build and publish**: GitHub Actions / BuildKit cache, multi-arch (`amd64` / `arm64`) where feasible.
- **Automated tests**: run `validate_env.py` on every image build in CI.
- **Extra ML stack**: optional layers for `accelerate`, `peft`, `bitsandbytes`, `datasets`, etc.
- **Security**: periodic base image rebuilds, `trivy` / `grype` scanning, non-root default user.
- **SBOM / provenance**: attach supply-chain metadata for enterprise adoption.
