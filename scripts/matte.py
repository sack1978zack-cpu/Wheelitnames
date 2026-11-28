#!/usr/bin/env python3
"""Matte magenta-keyed renders onto transparency and slice icon sheets.

The generator keys on a saturated flat magenta (#FF34FF). The matte works in
numpy: every pixel is scored for how close it is to that key, both outside the
object and inside enclosed areas (gear centres, lens interiors). Pixels that are
magenta-ish become transparent; the remaining fringe is pulled back towards
glass colour so no halo survives on the dark or light app background.

Usage:
  scripts/matte.py single <in.png> <out.png> [margin] [size]
  scripts/matte.py grid <in.png> <outdir> <cols> <rows> <names> [size]
"""
from __future__ import annotations

import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


def smooth_holes(mask: np.ndarray, min_frac: float = 0.0006, max_frac: float = 0.03) -> np.ndarray:
    """Keep only compact enclosed holes, and drop any that touch the frame."""
    from collections import deque as _dq
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    out = np.zeros_like(mask, dtype=bool)
    total = h * w
    for y in range(0, h, 2):
        for x in range(0, w, 2):
            if not mask[y, x] or seen[y, x]:
                continue
            q = _dq([(x, y)])
            seen[y, x] = True
            cells = []
            touches = False
            while q:
                cx, cy = q.popleft()
                cells.append((cx, cy))
                if cx < 2 or cy < 2 or cx > w - 3 or cy > h - 3:
                    touches = True
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((nx, ny))
            if touches or not (min_frac * total < len(cells) < max_frac * total):
                continue
            for cx, cy in cells:
                out[cy, cx] = True
    return out


def matte(img: Image.Image, key: str = "black") -> Image.Image:
    """Key a flat background out by luminance.

    "black" is used for icons and illustrations rendered on a flat #000000
    field: near-black pixels become transparent and the rounded-edge halo is
    ramped so no grey ring survives on the app's dark or light backgrounds.
    "magenta" keeps the original #FF34FF workflow for the logo renders.
    """
    rgb = np.asarray(img.convert("RGB")).astype(np.int16)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    if key == "black":
        lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255.0
        chroma = (np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)) / 255.0
        # Flat black stays black; coloured glass glows well above it.
        alpha = np.clip((lum - 0.035) / 0.16 + chroma * 1.6, 0, 1)
    else:
        hi = np.maximum(r, b)
        lo = np.minimum(r, b)
        keymask = (r > 195) & (b > 195) & (g < 100) & (np.abs(r - b) < 45)
        keymask = keymask | smooth_holes(keymask)
        inside = np.zeros_like(keymask, dtype=bool)
        h, w = keymask.shape
        q = deque()
        for x in range(w):
            for y in (0, h - 1):
                if keymask[y, x] and not inside[y, x]:
                    inside[y, x] = True
                    q.append((x, y))
        while q:
            x, y = q.popleft()
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and keymask[ny, nx] and not inside[ny, nx]:
                    inside[ny, nx] = True
                    q.append((nx, ny))
        alpha = np.where(inside, 0.0, 1.0).astype(np.float32)
    a = Image.fromarray((alpha * 255).astype(np.uint8), "L").filter(ImageFilter.GaussianBlur(0.6))
    out = img.convert("RGBA")
    out.putalpha(a)
    return despill(out)


def despill(img: Image.Image) -> Image.Image:
    arr = np.asarray(img).astype(np.int16)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    lo = np.minimum(r, b)
    fringe = (a < 252) & (g < lo - 16)
    extra = np.where(fringe, (lo - g) * 0.85, 0).astype(np.int16)
    g = np.clip(g + extra, 0, 255)
    r = np.where(fringe, np.minimum(r, g + 12), r)
    b = np.where(fringe, np.minimum(b, g + 12), b)
    arr[:, :, 1] = g
    arr[:, :, 0] = r
    arr[:, :, 2] = b
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def trim(img: Image.Image) -> Image.Image:
    box = img.getbbox()
    return img.crop(box) if box else img


def square(img: Image.Image, margin: float, size: int) -> Image.Image:
    img = trim(img)
    w, h = img.size
    side = int(max(w, h) * (1 + 2 * margin))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.paste(img, ((side - w) // 2, (side - h) // 2), img)
    return canvas.resize((size, size), Image.LANCZOS)


def single(src: str, dst: str, margin: float, size: int, key: str = "black") -> None:
    img = matte(Image.open(src), key)
    square(img, margin, size).save(dst)
    print(f"{dst} {size}x{size}")


def components(img: Image.Image, step: int = 3, min_area: int = 40):
    w, h = img.size
    alpha = img.getchannel("A")
    apx = alpha.load()
    gw, gh = w // step, h // step
    grid = [[apx[x * step, y * step] > 32 for x in range(gw)] for y in range(gh)]
    seen = [[False] * gw for _ in range(gh)]
    boxes = []
    for y in range(gh):
        for x in range(gw):
            if seen[y][x] or not grid[y][x]:
                continue
            q = deque([(x, y)])
            seen[y][x] = True
            minx = maxx = x
            miny = maxy = y
            area = 0
            while q:
                cx, cy = q.popleft()
                area += 1
                minx, maxx = min(minx, cx), max(maxx, cx)
                miny, maxy = min(miny, cy), max(maxy, cy)
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < gw and 0 <= ny < gh and not seen[ny][nx] and grid[ny][nx]:
                        seen[ny][nx] = True
                        q.append((nx, ny))
            if area >= min_area:
                boxes.append((minx * step, miny * step,
                              min((maxx + 1) * step, w), min((maxy + 1) * step, h)))
    return boxes


def grid(src: str, outdir: str, cols: int, rows: int, names: str, size: int, key: str = "black") -> None:
    sheet = matte(Image.open(src), key)
    w, h = sheet.size
    cw, ch = w / cols, h / rows
    centers = [((c + 0.5) * cw, (r + 0.5) * ch) for r in range(rows) for c in range(cols)]
    members: list[list[tuple[int, int, int, int]]] = [[] for _ in centers]
    for box in components(sheet):
        cx = (box[0] + box[2]) / 2
        cy = (box[1] + box[3]) / 2
        best = min(range(len(centers)),
                   key=lambda i: (centers[i][0] - cx) ** 2 + (centers[i][1] - cy) ** 2)
        members[best].append(box)
    Path(outdir).mkdir(parents=True, exist_ok=True)
    labels = names.split(",")
    for idx, label in enumerate(labels):
        if idx >= len(centers):
            break
        group = members[idx]
        if not group:
            print(f"warning: no artwork found for {label}")
            continue
        x0 = min(b[0] for b in group)
        y0 = min(b[1] for b in group)
        x1 = max(b[2] for b in group)
        y1 = max(b[3] for b in group)
        pad = int(max(x1 - x0, y1 - y0) * 0.05)
        cell = sheet.crop((max(0, x0 - pad), max(0, y0 - pad),
                           min(w, x1 + pad), min(h, y1 + pad)))
        out = Path(outdir) / f"{label}.png"
        square(cell, 0.04, size).save(out)
        print(f"{out} {size}x{size}")


if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "single":
        single(sys.argv[2], sys.argv[3],
               float(sys.argv[4]) if len(sys.argv) > 4 else 0.10,
               int(sys.argv[5]) if len(sys.argv) > 5 else 2048,
               sys.argv[6] if len(sys.argv) > 6 else "black")
    else:
        grid(sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), sys.argv[6],
             int(sys.argv[7]) if len(sys.argv) > 7 else 192)
