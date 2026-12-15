"""Procedural deep-space stage for the MLOps deck. No external/AI imagery."""
import os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(HERE, "assets")
os.makedirs(A, exist_ok=True)
rng = np.random.default_rng(604)
W, H = 2560, 1440
y, x = np.mgrid[0:H, 0:W].astype(np.float32)
u, v = x / W, y / H
base = np.array([8, 13, 28], np.float32)
img = base[None, None] * (1 - v[..., None]) + np.array([12, 18, 36], np.float32)[None, None] * v[..., None]
for cx, cy, col, reach in [
    (0.82, 0.20, (14, 51, 67), 0.75),
    (0.12, 0.86, (38, 28, 63), 0.82),
    (0.55, 0.48, (8, 22, 38), 1.10),
]:
    d = np.sqrt(((u - cx) * 1.5) ** 2 + (v - cy) ** 2)
    img += np.array(col, np.float32)[None, None] * np.clip(1 - d / reach, 0, 1)[..., None] ** 2
vignette = np.sqrt(((u - .5) * 1.2) ** 2 + ((v - .5) * 1.1) ** 2)
img *= (1 - .45 * np.clip(vignette - .25, 0, 1) ** 1.4)[..., None]
img += rng.normal(0, 1.1, (H, W, 1))
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(os.path.join(A, "stage-bg.jpg"), quality=93)

S = 768
y, x = np.mgrid[0:S, 0:S].astype(np.float32)
r = np.sqrt((x-S/2)**2 + (y-S/2)**2)/(S/2)
for name, rgb in [("glow.png", (44, 222, 214)), ("glow-lime.png", (186, 245, 95))]:
    alpha = np.clip(1-r, 0, 1)**2.35 * .45
    rgba = np.zeros((S, S, 4), np.uint8)
    rgba[..., :3] = rgb
    rgba[..., 3] = (alpha * 255).astype(np.uint8)
    Image.fromarray(rgba).save(os.path.join(A, name))

shadow = Image.new("L", (1024, 256), 0)
ImageDraw.Draw(shadow).ellipse([100, 80, 924, 190], fill=160)
shadow = shadow.filter(ImageFilter.GaussianBlur(32))
out = Image.new("RGBA", shadow.size, (0,0,0,0)); out.putalpha(shadow)
out.save(os.path.join(A, "shadow.png"))
Image.new("RGBA", (1,1), (0,0,0,0)).save(os.path.join(A, "clear.png"))
print("MLOps stage assets ready")
