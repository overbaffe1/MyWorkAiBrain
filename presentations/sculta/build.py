#!/usr/bin/env python3
"""Build the optional Sculta static-gearbox pilot and its inspection artifacts."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "models" / "gear-train.sculta"
SCULTA = ["npx", "--yes", "sculta-3d@0.4.7"]


def run(*args: str, critique: bool = False) -> str:
    result = subprocess.run(
        [*SCULTA, *args], cwd=ROOT, text=True,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
    )
    print(result.stdout, end="")
    if result.returncode:
        raise SystemExit(result.returncode)
    if critique and "lint[WARN" in result.stdout:
        raise SystemExit("Sculta critique reported warnings; fix the assembly before accepting it.")
    return result.stdout


def main() -> None:
    (ROOT / "assets").mkdir(exist_ok=True)
    (ROOT / "models" / "glb").mkdir(parents=True, exist_ok=True)
    (ROOT / "models" / "stl").mkdir(parents=True, exist_ok=True)

    run(
        "eval", "--strict", "--critique", "--scene",
        "--out", "models/glb/gear-train.glb",
        "--render", "assets/gear-train-quad.png", "--view", "quad", "--size", "900",
        "--draw", "assets/gear-train-blueprint.svg",
        str(SOURCE.relative_to(ROOT)), critique=True,
    )
    run(
        "eval", "--strict", "--scene",
        "--out", "models/stl/gear-train.stl",
        str(SOURCE.relative_to(ROOT)),
    )

    outputs = (
        ROOT / "models/glb/gear-train.glb",
        ROOT / "models/stl/gear-train.stl",
        ROOT / "assets/gear-train-quad.png",
        ROOT / "assets/gear-train-blueprint.svg",
    )
    missing = [str(path.relative_to(ROOT)) for path in outputs if not path.is_file() or path.stat().st_size == 0]
    if missing:
        raise SystemExit(f"Sculta produced missing/empty files: {', '.join(missing)}")
    print("SCULTA_PILOT_BUILD_OK — strict checks passed; critique has no warnings.")


if __name__ == "__main__":
    main()
