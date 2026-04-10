# Hugging Face Transformers + DeepSpeed on PyTorch 2.0.1 (CUDA 11.8)
# Torch and CUDA runtime come from the official image; do not reinstall torch from PyPI alone
# (would risk a CPU-only wheel). HF + DeepSpeed are pinned in requirements.txt.
FROM pytorch/pytorch:2.0.1-cuda11.8-cudnn8-devel

LABEL org.opencontainers.image.title="huggingface-pytorch-deepspeed" \
      org.opencontainers.image.description="PyTorch 2.0.1, Transformers 4.30.2, DeepSpeed 0.9.5, CUDA 11.8"

ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /workspace

# Minimal OS packages: git for pip VCS installs and common HF workflows; build chain already in devel base
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt /tmp/requirements.txt
RUN pip install --upgrade pip \
    && pip install -r /tmp/requirements.txt \
    && rm -f /tmp/requirements.txt

COPY validate_env.py example_train.py /workspace/

CMD ["/bin/bash"]
