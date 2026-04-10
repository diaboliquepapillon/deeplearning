# Training lab (curated notebooks and scripts)

This directory is a **curated learning lab** for Hugging Face Transformers, TRL, DeepSpeed, FSDP, quantisation, and related workflows. Many notebooks follow well-known public tutorials (for example Philipp Schmid’s [deep-learning-pytorch-huggingface](https://github.com/philschmid/deep-learning-pytorch-huggingface) ecosystem). Use them to **study and reproduce** experiments—not every file here is original research.

## Start here (one path)

1. Ensure a Python environment with PyTorch and (for GPU notebooks) a suitable CUDA stack—or use the Docker image in [../pytorch-deep-learning-containers/README.md](../pytorch-deep-learning-containers/README.md).
2. Open **`pytorch-2-0-bert-text-classification.ipynb`** for a relatively self-contained **classification** introduction, or **`flan-t5-samsum-summarization.ipynb`** for **seq2seq**.
3. Read the matching sections in the Transformers docs for APIs you see in the notebook.

## Notebooks by theme

| Theme | Examples in this folder |
| --- | --- |
| Summarisation / seq2seq | `flan-t5-samsum-summarization.ipynb`, `deepseed-flan-t5-summarization.ipynb` |
| Large-model DeepSpeed | `deepseed-falcon-180b-lora-fa.ipynb`, configs under `configs/` |
| Instruction tuning / LoRA | `instruction-tune-llama-2-int4.ipynb`, `gemma-lora-example.ipynb` |
| FSDP / distributed | `fsdp-qlora-distributed-llama3.ipynb`, `accelerate-tpu-bert-text-classification.ipynb` |
| Alignment (DPO / GRPO) | `dpo-align-llms-in-2024-with-trl.ipynb`, `mini-deepseek-r1-aha-grpo.ipynb`, `rl-with-llms-in-2025-dpo.ipynb` |
| Quantisation | `optimize-llama-2-gptq.ipynb` |
| Embeddings / RAG | `fine-tune-embedding-model-for-rag.ipynb` |
| Modern BERT | `fine-tune-modern-bert-in-2025.ipynb` |

## Scripts and configs

- **`scripts/`** — runnable entrypoints (DPO, DeepSpeed seq2seq, GRPO, etc.).
- **`configs/`** — DeepSpeed and Accelerate YAML/JSON snippets for multi-GPU setups.
- **`receipes/`** — YAML recipes (naming preserved from upstream).

## Attribution

When you fork or present this repo publicly, keep **clear attribution** to original tutorial authors and links where notebooks were derived from external sources. Add your own runs, logs, or changes in commits so interviewers can see **your** deltas.
