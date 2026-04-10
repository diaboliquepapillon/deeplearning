# Repository architecture (high level)

```mermaid
flowchart TB
  subgraph web [Next_js_app]
    pages[App_Router_pages]
    apiRoute[api_analyse]
  end
  subgraph ml_client [Inference]
    zsl[Transformers_js_zero_shot]
    kb[Rule_based_fallback]
  end
  subgraph ops [Containers]
    pdc[pytorch_deep_learning_containers]
    legacy[container_NGC_legacy]
  end
  subgraph lab [Training_lab]
    notebooks[training_notebooks]
    inference_docs[inference_guides]
  end
  pages --> apiRoute
  apiRoute --> zsl
  apiRoute --> kb
  pdc -.->|GPU_training| lab
  legacy -.->|alternate_image| lab
```

- **Web:** Helpdesk UI + `POST /api/analyse`.
- **Lab:** Curated Hugging Face / PyTorch / DeepSpeed learning materials under `training/` and `inference/`.
- **Ops:** Primary CUDA 11.8 + PyTorch 2.0.1 image in `pytorch-deep-learning-containers/`; `container/` retains an NGC-oriented Dockerfile for reference.
