# Sculta static-CAD pilot · open gear train

This is an **optional, static-mechanics experiment** for the presentation pipeline: a small two-gear reducer authored in Sculta-Pipe and exported as named GLB parts, STL, a four-view PNG, and a dimensioned SVG. It demonstrates Sculta where it is useful—quick hard-surface geometry and deterministic checks—without replacing Blender or adding a required dependency.

<p align="center">
  <img src="assets/gear-train-quad.png" width="92%" alt="Four-view Sculta preview of a copper pinion and brass wheel on a graphite base">
</p>

- [Dimensioned orthographic drawing (SVG)](assets/gear-train-blueprint.svg)
- [Assembly GLB (7 named parts)](models/glb/gear-train.glb)
- [Combined STL](models/stl/gear-train.stl)
- [Parametric source (millimeters)](models/gear-train.sculta)

## Rebuild and validate

Requires Python 3.10+ and Node.js 18+. Sculta is invoked on demand from npm and pinned to `0.4.7`; it is **not** installed as a project dependency, so normal Blender/PowerPoint builds do not need it.

```bash
python3 presentations/sculta/build.py
```

The build runs Sculta's strict watertightness checks and its deterministic assembly critique, then exports all four artifacts above. It exits unsuccessfully if the critique emits a warning or an output is missing. The source declares `units("mm")`, so the blueprint dimensions are labeled in millimeters and the GLB exporter converts to meters.

## Verified pilot result

Tested with `sculta-3d@0.4.7`:

- **7 named parts**; every part reports `WT=ok`, `NM=0`, `B=0`.
- **Zero critique warnings**, including no part intersections or suspicious assembly gaps. The gear phase is offset by half a tooth so the pinion and wheel mesh without overlapping.
- Sculta emitted a **quad-view raster preview** and a **1200 × 900 dimensioned SVG** (`88 × 54 × 29 mm`). The GLB and STL exports were both generated from the same source.
- The PNG preview was opened and inspected; the four projections are legible and the isometric view shows both meshing gears, shafts, mounting holes, and two contrasting metal finishes.

## Where this fits

Use the Sculta path for a static mechanical prop, a quick mesh-quality gate, or a technical blueprint. For a live PowerPoint model, import the GLB into Blender and build the rig/animation with the repository's existing `Rig` workflow; Sculta's geometry export does not replace the project's skeletal-animation pipeline. See [`../cantillon/models/rig.py`](../cantillon/models/rig.py), [`../../AGENTS.md`](../../AGENTS.md), and [the Sculta project](https://github.com/wrong-nebula/sculta).
