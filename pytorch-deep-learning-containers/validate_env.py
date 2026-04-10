#!/usr/bin/env python3
"""Verify PyTorch, Transformers, DeepSpeed versions and CUDA visibility inside the container."""

from __future__ import annotations

import sys
from typing import Any


def _version_ok(actual: str, expected_prefix: str) -> bool:
    """Allow base-image torch tags like 2.0.1+cu118 when expecting 2.0.1."""
    normalized = actual.split("+")[0]
    return normalized == expected_prefix or actual.startswith(expected_prefix + "+")


def check_import(name: str) -> Any:
    try:
        return __import__(name)
    except ImportError as e:
        print(f"FAIL  Could not import {name}: {e}")
        sys.exit(1)


def main() -> int:
    print("=== Environment validation ===\n")

    failures: list[str] = []

    torch = check_import("torch")
    transformers = check_import("transformers")
    deepspeed = check_import("deepspeed")

    torch_v = torch.__version__
    tf_v = transformers.__version__
    ds_v = deepspeed.__version__

    print(f"torch         {torch_v}")
    print(f"transformers  {tf_v}")
    print(f"deepspeed     {ds_v}")
    print(f"torch.version.cuda (build): {torch.version.cuda}")

    if not _version_ok(torch_v, "2.0.1"):
        failures.append(f"torch version expected 2.0.1 (or 2.0.1+cu*), got {torch_v}")
    if tf_v != "4.30.2":
        failures.append(f"transformers expected 4.30.2, got {tf_v}")
    if ds_v != "0.9.5":
        failures.append(f"deepspeed expected 0.9.5, got {ds_v}")

    cuda_avail = torch.cuda.is_available()
    print(f"\ntorch.cuda.is_available(): {cuda_avail}")

    if cuda_avail:
        n = torch.cuda.device_count()
        print(f"torch.cuda.device_count(): {n}")
        for i in range(n):
            print(f"  [{i}] {torch.cuda.get_device_name(i)}")
    else:
        print("No GPU visible to PyTorch (expected on CPU-only hosts or without --gpus).")

    print("\n=== Summary ===")
    if failures:
        for f in failures:
            print(f"FAIL  {f}")
        print("\nResult: FAIL")
        return 1

    print("PASS  Package versions OK")
    if not cuda_avail:
        print("WARN  CUDA not available (optional for CPU smoke tests)")
    print("\nResult: PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
