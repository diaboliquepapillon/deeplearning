#!/usr/bin/env python3
"""
Minimal placeholder training script: one forward pass on CUDA if available, else CPU.
Mount your project at /workspace and replace this with your real entrypoint.
"""

from __future__ import annotations

import argparse

import torch


def main() -> None:
    parser = argparse.ArgumentParser(description="Example PyTorch sanity check")
    parser.add_argument("--foo", default="bar", help="Example CLI flag (unused)")
    args = parser.parse_args()

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"device={device} foo={args.foo!r}")

    x = torch.randn(4, 8, device=device)
    y = torch.randn(8, 2, device=device)
    z = x @ y
    print(f"matmul output shape: {tuple(z.shape)}, norm={float(z.norm()):.4f}")


if __name__ == "__main__":
    main()
