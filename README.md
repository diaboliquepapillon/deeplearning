# Deep learning with PyTorch and Hugging Face

A collection of notebooks, production-ready training scripts, and inference examples for fine-tuning and deploying large language models (LLMs) using PyTorch and the Hugging Face ecosystem. Topics range from supervised fine-tuning with QLoRA on a single GPU to distributed GRPO reinforcement learning across multi-node SLURM clusters.

## Key techniques and models covered

| Topic | Models | Method |
|---|---|---|
| Supervised fine-tuning (SFT) | Llama 3.1 8B, Qwen 2.5 | QLoRA, full fine-tune, Spectrum |
| Seq2seq summarization | FLAN-T5 XL/XXL | DeepSpeed ZeRO-3, int8 PEFT |
| Instruction tuning | Llama 2 | 4-bit quantization + LoRA |
| Preference alignment | Llama 3.1 8B | DPO (offline + on-policy) |
| Reinforcement learning | Qwen 2.5 3B | GRPO (DeepSeek R1 "aha moment" reproduction) |
| Distributed training | Llama 3 | FSDP + QLoRA |
| Quantization | Llama 2, StarCoder | GPTQ |
| Encoder classification | ModernBERT | Fine-tuning for LLM routing |
| Multimodal fine-tuning | Vision-language models | TRL |
| Embedding fine-tuning | Embedding models | RAG-optimised contrastive training |
| Inference | Llama 2, StarCoder, Idefics | TGI, FP8, speculative decoding, vLLM |

## Tech stack

- **Framework**: PyTorch 2.x
- **Hugging Face**: `transformers`, `datasets`, `accelerate`, `trl`, `peft`
- **Distributed training**: DeepSpeed ZeRO-1/3, FSDP, SLURM + `torchrun`
- **Quantisation**: BitsAndBytes (4-bit NF4), GPTQ
- **Optimisations**: Flash Attention 2, Liger Kernel, gradient checkpointing, sequence packing
- **Inference**: vLLM (with GRPO online generation), Hugging Face TGI
- **Container**: NVIDIA PyTorch base image (`nvcr.io/nvidia/pytorch:22.12-py3`) + Docker

## Installation

### Option 1 — Docker (recommended for GPU training)

```bash
# Build the image
docker build -t hf-pytorch:latest -f container/Dockerfile container/

# Run interactively with all GPUs
docker run --gpus all -it --rm \
  --ipc=host \
  --volume="$PWD:/workspace" \
  hf-pytorch:latest
```

The image pins: `torch==2.0.1`, `transformers==4.30.2`, `datasets==2.13.0`, `accelerate==0.20.3`, `deepspeed==0.9.5`, CUDA 11.8.

### Option 2 — Install dependencies directly

```bash
pip install torch torchvision torchaudio
pip install transformers datasets accelerate trl peft deepspeed
pip install bitsandbytes flash-attn liger-kernel vllm  # optional speed/memory optimisations
```

## How to run

### Single-GPU SFT with QLoRA (Llama 3.1 8B)

```bash
accelerate launch training/scripts/run_sft.py \
  --config training/receipes/llama-3-1-8b-qlora.yaml
```

### Multi-GPU GRPO training (Qwen 2.5 3B, DeepSpeed ZeRO-3 + vLLM)

```bash
accelerate launch \
  --config_file training/configs/accelerate_configs/deepspeed_zero3.yaml \
  --num_processes 4 \
  training/scripts/run_r1_grpo.py \
  --config training/receipes/grpo-qwen-2.5-3b-deepseek-r1-countdown.yaml
```

### SLURM cluster

```bash
sbatch training/launch.slurm training/receipes/grpo-qwen-2.5-3b-deepseek-r1-countdown.yaml
```

### DPO alignment

```bash
accelerate launch \
  --config_file training/configs/accelerate_configs/deepspeed_zero3.yaml \
  training/scripts/dpo/run_dpo.py \
  --config training/receipes/dpo-llama-3-1-8b-qlora.yaml
```

Notebooks in `training/` can be run directly in Jupyter; each notebook installs its own dependencies in the first cell.

## Project structure

```
.
├── assets/                         # Training curves and result screenshots
├── container/
│   ├── Dockerfile                  # GPU Docker image (PyTorch + DeepSpeed + HF stack)
│   └── README.md
├── inference/
│   ├── README.md                   # TGI quick-start (BLOOM, Llama 2 GPTQ)
│   ├── fp8-inference.md
│   ├── idefics.md
│   ├── llama-7b.md
│   ├── speculative.md
│   ├── starcoder_gptq.md
│   ├── starcoder_load.js
│   └── vllm-function-calling.md
└── training/
    ├── configs/
    │   ├── accelerate_configs/     # DeepSpeed ZeRO-1/3, FSDP, FSDP+QLoRA YAML configs
    │   ├── ds_flan_t5_*.json       # DeepSpeed configs for FLAN-T5
    │   ├── ds_falcon_180b_*.json   # DeepSpeed configs for Falcon 180B
    │   └── spectrum/               # Spectrum SNR layer-selection config (Llama 3.1 8B)
    ├── receipes/                   # Ready-to-use training YAML configs (model + hyperparams)
    ├── scripts/
    │   ├── run_sft.py              # SFT trainer (QLoRA / full / Spectrum)
    │   ├── run_fsdp_qlora.py       # FSDP + QLoRA distributed SFT
    │   ├── run_r1_grpo.py          # GRPO reinforcement learning
    │   ├── dpo/run_dpo.py          # DPO preference alignment
    │   ├── run_seq2seq_deepspeed.py
    │   ├── merge_adapter_weights.py
    │   └── bloke_gptq.py
    ├── preprocessing/
    │   └── create_flan_t5_cnn_dataset.py
    ├── utils/
    │   ├── falcon_patch.py
    │   ├── llama_patch.py
    │   └── peft_utils.py
    ├── *.ipynb                     # Step-by-step tutorial notebooks (see list below)
    ├── inference.py
    ├── run_ds_lora.py
    ├── launch.slurm                # Multi-node SLURM job launcher
    └── scripts/example.slurm
```

### Notebooks

| Notebook | Topic |
|---|---|
| `fine-tune-llms-in-2025.ipynb` | SFT with QLoRA, Spectrum, Flash Attention, DeepSpeed |
| `rl-with-llms-in-2025-dpo.ipynb` | DPO alignment on math reasoning |
| `mini-deepseek-r1-aha-grpo.ipynb` | GRPO RL — reproducing DeepSeek R1 "aha moment" |
| `fine-tune-modern-bert-in-2025.ipynb` | ModernBERT classifier for LLM routing |
| `fine-tune-multimodal-llms-with-trl.ipynb` | Multimodal LLM fine-tuning with TRL |
| `fine-tune-embedding-model-for-rag.ipynb` | Embedding model fine-tuning for RAG |
| `fsdp-qlora-distributed-llama3.ipynb` | Distributed Llama 3 training with FSDP + QLoRA |
| `dpo-align-llms-in-2024-with-trl.ipynb` | DPO alignment with TRL (2024 guide) |
| `fine-tune-llms-in-2024-with-trl.ipynb` | SFT with TRL (2024 guide) |
| `instruction-tune-llama-2-int4.ipynb` | Instruction tuning Llama 2 in 4-bit |
| `optimize-llama-2-gptq.ipynb` | GPTQ quantization for Llama 2 |
| `gemma-lora-example.ipynb` | Gemma fine-tuning with ChatML and LoRA |
| `deepseed-falcon-180b-lora-fa.ipynb` | Falcon 180B with DeepSpeed ZeRO + LoRA + Flash Attention |
| `deepseed-flan-t5-summarization.ipynb` | FLAN-T5 summarization with DeepSpeed |
| `flan-t5-samsum-summarization.ipynb` | FLAN-T5 chat/dialogue summarization |
| `peft-flan-t5-int8-summarization.ipynb` | FLAN-T5 int8 fine-tuning with PEFT |
| `accelerate-tpu-bert-text-classification.ipynb` | BERT classification on TPU with Accelerate |
| `pytorch-2-0-bert-text-classification.ipynb` | BERT classification with PyTorch 2.0 |

## Notable results

- **GRPO / DeepSeek R1 reproduction**: Qwen 2.5 3B trained on the Countdown game (50k samples, 450 steps) using rule-based format and equation correctness rewards. Training curves visible in `assets/tensorboard-r1.png` and `assets/grpo.png`.
- **DPO alignment**: Win-rate evaluation against GPT-4 (`assets/win_rate_gpt-4-1106-preview.png`) after aligning a fine-tuned math reasoning model with on-policy DPO.
- **FLAN-T5 summarization**: TensorBoard training curves in `assets/flan-t5-tensorboard.png` and `assets/tensorboard.png`.
