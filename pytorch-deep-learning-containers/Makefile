# Image coordinates (keep in sync with README)
IMAGE ?= philschmi/huggingface-pytorch
TAG   ?= 2.0.1-transformers4.30.2-deepspeed0.9.5-cuda11.8

.PHONY: check-docker build build-latest run shell validate validate-cpu pull push help

help:
	@echo "Targets: check-docker build build-latest run shell validate validate-cpu pull push"

# Fails fast with install hints when the docker CLI is missing (common on macOS before Docker Desktop).
check-docker:
	@command -v docker >/dev/null 2>&1 || ( \
		printf '\nError: docker was not found on your PATH.\n\n'; \
		printf '  macOS: install Docker Desktop, start it, then run:  docker version\n'; \
		printf '         https://docs.docker.com/desktop/install/mac-install/\n\n'; \
		printf '  Linux: install Docker Engine and (for GPU) NVIDIA Container Toolkit.\n\n'; \
		exit 1)

build: check-docker
	docker build -t $(IMAGE):$(TAG) -t $(IMAGE):latest -f Dockerfile .

build-latest: build

run: check-docker
	docker run --gpus all -it --rm $(IMAGE):latest

shell: check-docker
	docker run --gpus all -it --rm $(IMAGE):latest /bin/bash

validate: check-docker
	docker run --rm --gpus all $(IMAGE):latest python /workspace/validate_env.py

# For hosts without NVIDIA Container Toolkit / GPU (version checks only; CUDA will warn)
validate-cpu: check-docker
	docker run --rm $(IMAGE):latest python /workspace/validate_env.py

pull: check-docker
	docker pull $(IMAGE):latest
	docker pull $(IMAGE):$(TAG)

push: check-docker
	docker push $(IMAGE):$(TAG)
	docker push $(IMAGE):latest
