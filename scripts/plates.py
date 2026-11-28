#!/usr/bin/env python3
"""Builds the illustration plates that sit behind the guides and onboarding.

These are drawn in code from the approved brand palette: a deep gradient field,
soft bloom, a faint film grain and a frosted glass object with a refracted
interior, specular top edge and contact shadow. They are the fallback artwork if
a rendered still life is not available, and they keep the build shippable.
"""
from __future__ import annotations

import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

BRAND = Path(__file__).resolve().parent.parent / 'public/brand'
AZURE = (79, 124, 255)
VIOLET = (123, 92, 255)
ORCHID = (229, 92, 196)
AMBER = (255, 179, 107)
MINT = (79, 209, 165)


def gradient(w, h) -> Image.Image:
    im = Image.new('RGB', (w, h), (10, 14, 31))
    d = ImageDraw.Draw(im)
    for y in range(h):
        t = y / h
        c = (
            int(10 + 18 * t),
            int(14 + 20 * t),
            int(31 + 40 * t),
        )
        d.line((0, y, w, y), fill=c)
    return im


def bloom(im: Image.Image, cx, cy, radius, colour, alpha) -> Image.Image:
    w, h = im.size
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    steps = 26
    for i in range(steps, 0, -1):
        r = radius * i / steps
        a = int(alpha * (1 - i / steps) ** 2.1)
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=colour + (a,))
    layer = layer.filter(ImageFilter.GaussianBlur(radius * 0.10))
    return Image.alpha_composite(im.convert('RGBA'), layer)


def grain(im: Image.Image, amount=6) -> Image.Image:
    w, h = im.size
    noise = Image.effect_noise((w, h), 26).convert('L')
    noise = noise.filter(ImageFilter.GaussianBlur(0.4))
    grey = Image.merge('RGB', (noise, noise, noise))
    return Image.blend(im.convert('RGB'), grey, amount / 255)


def rounded_mask(size, radius):
    w, h = size
    mask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    return mask


def glass_card(w, h, radius=26, tilt=0.0, tint=None, alpha=54):
    """A frosted glass card: soft body, refracted interior, bright top edge."""
    S = 3  # supersample for clean edges
    W, H = w * S, h * S
    card = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    mask = rounded_mask((W, H), radius * S)

    body = Image.new('RGBA', (W, H), (18, 24, 62, alpha + 58))
    # Interior refraction: two crossing colour sweeps, clipped to the card.
    sweep = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sweep)
    sd.polygon([(-W * 0.2, H * 0.9), (W * 0.7, -H * 0.3), (W * 1.05, H * 0.15), (W * 0.1, H * 1.2)],
               fill=AZURE + (128,))
    sd.polygon([(W * 0.35, H * 1.05), (W * 1.1, H * 0.25), (W * 1.1, H * 0.75), (W * 0.6, H * 1.1)],
               fill=ORCHID + (112,))
    sweep = sweep.filter(ImageFilter.GaussianBlur(28 * S))
    body = Image.alpha_composite(body, sweep)

    # Top sheen and bottom falloff.
    sheen = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh = ImageDraw.Draw(sheen)
    for y in range(H):
        a = int(46 * max(0.0, 1 - y / (H * 0.5)))
        sh.line((0, y, W, y), fill=(255, 255, 255, a))
    body = Image.alpha_composite(body, sheen)

    body.putalpha(ImageChops.multiply(body.getchannel('A'), mask))
    card = Image.alpha_composite(card, body)

    # Specular rim: brighter along the top-left, fading round the card.
    rim = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim)
    rd.rounded_rectangle((2, 2, W - 3, H - 3), radius=radius * S, outline=(255, 255, 255, 150), width=max(2, S))
    fade = Image.new('L', (W, H), 0)
    fd = ImageDraw.Draw(fade)
    for y in range(H):
        fd.line((0, y, W, y), fill=int(255 * max(0.35, 1 - y / H)))
    rim.putalpha(ImageChops.multiply(rim.getchannel('A'), fade))
    card = Image.alpha_composite(card, rim)

    # A soft outer glow along the rim, so the glass reads as emitting light.
    glowlayer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    gd2 = ImageDraw.Draw(glowlayer)
    gd2.rounded_rectangle((3, 3, W - 4, H - 4), radius=radius * S, outline=(196, 214, 255, 120), width=max(3, 2 * S))
    glowlayer = glowlayer.filter(ImageFilter.GaussianBlur(6 * S))
    card = Image.alpha_composite(card, glowlayer)

    # Small inner highlight, as if light is catching the top-left corner.
    sparkle = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sdx = ImageDraw.Draw(sparkle)
    sdx.ellipse((W * 0.02, H * 0.0, W * 0.42, H * 0.34), fill=(255, 255, 255, 62))
    sparkle = sparkle.filter(ImageFilter.GaussianBlur(30 * S))
    sparkle.putalpha(ImageChops.multiply(sparkle.getchannel('A'), mask))
    card = Image.alpha_composite(card, sparkle)

    if tilt:
        card = card.rotate(tilt, expand=True, resample=Image.BICUBIC)
    return card.resize((card.width // S, card.height // S), Image.LANCZOS)


def contact_shadow(card, offset=(0, 26), blur=34, alpha=150):
    shadow = Image.new('RGBA', card.size, (0, 0, 0, 0))
    alpha_ch = card.getchannel('A').point(lambda v: int(v * alpha / 255))
    shadow.putalpha(alpha_ch)
    shadow = shadow.filter(ImageFilter.GaussianBlur(blur))
    return shadow


def place(im, card, x, y, shadow=True):
    if shadow:
        sh = contact_shadow(card)
        im.alpha_composite(sh, (x + 8, y + 30))
    im.alpha_composite(card, (x, y))
    return im


def scene_guides(n, kind):
    w, h = 1600, 900
    im = gradient(w, h).convert('RGBA')
    im = bloom(im, 260, 150, 620, AZURE, 120)
    im = bloom(im, 1370, 210, 560, ORCHID, 95)
    im = bloom(im, 820, 880, 700, VIOLET, 105)
    ox, oy = w // 2, h // 2

    if kind == 'card':
        place(im, glass_card(430, 300, tilt=-4), ox - 215, oy - 150)
        place(im, glass_card(300, 210, tilt=5, alpha=40), ox + 40, oy + 40)
    elif kind == 'speech':
        place(im, glass_card(360, 250, radius=60, tilt=-6), ox - 400, oy - 170)
        place(im, glass_card(320, 220, radius=60, tilt=7), ox + 40, oy - 60)
    elif kind == 'knot':
        for i, ang in enumerate((-18, 0, 18)):
            place(im, glass_card(360, 300, radius=70, tilt=ang), ox - 180 + i * 40, oy - 150 + i * 18)
    elif kind == 'key':
        place(im, glass_card(280, 280, radius=90, tilt=45), ox - 140, oy - 170)
        place(im, glass_card(210, 90, radius=24, tilt=45), ox + 40, oy + 20)
    elif kind == 'bubble':
        place(im, glass_card(400, 280, radius=90, tilt=-5), ox - 380, oy - 160)
        place(im, glass_card(300, 210, radius=80, tilt=6), ox + 60, oy - 20)
    elif kind == 'clock':
        place(im, glass_card(400, 400, radius=200), ox - 200, oy - 200)
        im = bloom(im, ox, oy, 260, AMBER, 70)
    elif kind == 'lantern':
        place(im, glass_card(250, 330, radius=44), ox - 125, oy - 200)
        im = bloom(im, ox, oy + 30, 240, AMBER, 100)
    elif kind == 'hourglass':
        place(im, glass_card(300, 380, radius=70, tilt=-6), ox - 170, oy - 200)
        place(im, glass_card(300, 380, radius=70, tilt=6), ox - 130, oy - 170)
    elif kind == 'bookmark':
        place(im, glass_card(230, 400, radius=26, tilt=3), ox - 115, oy - 210)
        im = bloom(im, ox + 120, oy, 220, ORCHID, 80)
    elif kind == 'compass':
        place(im, glass_card(400, 400, radius=200), ox - 200, oy - 200)
        place(im, glass_card(90, 260, radius=20, tilt=28), ox - 40, oy - 60)
    elif kind == 'bell':
        place(im, glass_card(330, 330, radius=150), ox - 165, oy - 200)
        place(im, glass_card(140, 90, radius=24), ox - 70, oy + 90)
        im = bloom(im, ox, oy, 230, AMBER, 80)
    elif kind == 'lens':
        for i, (dx, dy) in enumerate(((-330, 210), (250, 250), (-180, 300))):
            place(im, glass_card(250, 160, radius=18, tilt=i * 5 - 5, alpha=34), ox + dx, oy + dy, shadow=False)
        place(im, glass_card(360, 360, radius=180), ox - 180, oy - 210)
        place(im, glass_card(70, 200, radius=22, tilt=-35), ox + 130, oy + 90)
    return im


def scene_onboarding(kind):
    w, h = 1600, 1200
    im = gradient(w, h).convert('RGBA')
    im = bloom(im, 300, 220, 640, AZURE, 115)
    im = bloom(im, 1300, 300, 600, ORCHID, 95)
    im = bloom(im, 800, 1150, 760, VIOLET, 110)
    ox, oy = w // 2, h // 2
    if kind == 'meet':
        place(im, glass_card(300, 300, radius=150), ox - 420, oy - 60)
        place(im, glass_card(300, 300, radius=150), ox + 120, oy - 60)
        place(im, glass_card(300, 200, radius=26), ox - 150, oy + 180)
    elif kind == 'note':
        place(im, glass_card(460, 320, radius=30), ox - 230, oy - 170)
        place(im, glass_card(150, 150, radius=24, tilt=8), ox + 180, oy + 60)
        im = bloom(im, ox, oy, 330, AMBER, 55)
    else:
        for i in range(5):
            place(im, glass_card(420, 290, radius=30), ox - 210 + i * 10, oy - 140 - i * 22)
        im = bloom(im, ox, oy, 300, ORCHID, 85)
    return im


def scene_empty(kind):
    size = 1200
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    o = size // 2
    if kind == 'no-people':
        place(im, glass_card(430, 300, radius=26), o - 215, o - 190)
        place(im, glass_card(160, 60, radius=16), o - 80, o + 150)
    elif kind == 'no-results':
        for i, (dx, dy) in enumerate(((-260, 190), (200, 230), (-90, 290))):
            place(im, glass_card(230, 150, radius=18, tilt=i * 6 - 6, alpha=34), o + dx, o + dy, shadow=False)
        place(im, glass_card(330, 330, radius=165), o - 165, o - 210)
        place(im, glass_card(64, 180, radius=20, tilt=-35), o + 120, o + 40)
    elif kind == 'no-places':
        place(im, glass_card(440, 340, radius=26, alpha=40), o - 220, o - 40)
        place(im, glass_card(260, 300, radius=120), o - 130, o - 240)
        place(im, glass_card(60, 60, radius=20), o - 30, o + 110)
    else:
        for i in range(3):
            place(im, glass_card(430, 290, radius=26), o - 215, o - 60 + i * 60, shadow=(i == 2))
        place(im, glass_card(200, 120, radius=22, tilt=-8), o - 100, o - 240)
        check = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        cd = ImageDraw.Draw(check)
        cd.line((o - 70, o - 210, o - 20, o - 160), fill=MINT + (235,), width=20)
        cd.line((o - 20, o - 160, o + 80, o - 260), fill=MINT + (235,), width=20)
        check = check.filter(ImageFilter.GaussianBlur(6))
        im = Image.alpha_composite(im, check)
    return im


def wheel(centre, count=7, card=(520, 340), spread=13, lift=44):
    """A fan of glass cards around a horizontal axis, like the logo mark."""
    cx, cy = centre
    cards = []
    for i in range(count):
        offset = i - (count - 1) / 2
        tilt = offset * spread
        depth = 1 - abs(offset) / (count * 0.9)
        w = int(card[0] * (0.72 + 0.28 * depth))
        h = int(card[1] * (0.72 + 0.28 * depth))
        c = glass_card(w, h, radius=max(14, int(h * 0.075)), tilt=tilt, alpha=int(38 + 34 * depth))
        cards.append((c, offset, depth))
    return cards


def place_wheel(im, centre, count=7, card=(520, 340)):
    cx, cy = centre
    for c, offset, depth in wheel(centre, count, card):
        x = int(cx - c.width / 2 + offset * 54)
        y = int(cy - c.height / 2 + abs(offset) * abs(offset) * 9 - offset * 10)
        place(im, c, x, y, shadow=(depth > 0.6))


def save(im, name, width, transparent=False):
    if transparent:
        out = im.resize((width, int(width * im.height / im.width)), Image.LANCZOS)
        out.save(BRAND / f'{name}.png')
        print(f'{name}: {out.size[0]}x{out.size[1]} transparent')
        return
    im = grain(im.convert('RGB'), 7)
    out = im.resize((width, int(width * im.height / im.width)), Image.LANCZOS)
    out.save(BRAND / f'{name}.avif', quality=82, format='AVIF')
    out.save(BRAND / f'{name}.webp', quality=84, format='WEBP')
    out.save(BRAND / f'{name}.png')
    print(f'{name}: {out.size[0]}x{out.size[1]}')


def main():
    random.seed(7)
    kinds = ['card', 'speech', 'knot', 'key', 'bubble', 'clock',
             'lantern', 'hourglass', 'bookmark', 'compass', 'bell', 'lens']
    for i, kind in enumerate(kinds, 1):
        save(scene_guides(i, kind), f'guide-{i:02d}', 1600)
    for name, kind in (('onboarding-1', 'meet'), ('onboarding-2', 'note'), ('onboarding-3', 'spin')):
        save(scene_onboarding(kind), name, 1600)
    for kind in ('no-people', 'no-results', 'no-places', 'caught-up'):
        save(scene_empty(kind), f'empty-{kind}', 1200, transparent=True)

    # Background plates: the same gradient field without any object.
    for name in ('bg-dark', 'bg-light'):
        w, h = 2400, 1600
        if name == 'bg-dark':
            im = gradient(w, h).convert('RGBA')
            im = bloom(im, 400, 300, 900, AZURE, 120)
            im = bloom(im, 2000, 400, 820, ORCHID, 95)
            im = bloom(im, 1200, 1500, 1000, VIOLET, 105)
        else:
            im = Image.new('RGBA', (w, h), (238, 241, 255, 255))
            im = bloom(im, 400, 300, 900, AZURE, 46)
            im = bloom(im, 2000, 400, 820, ORCHID, 40)
            im = bloom(im, 1200, 1500, 1000, VIOLET, 44)
        out = grain(im.convert('RGB'), 4)
        out.save(BRAND / f'{name}.avif', quality=84, format='AVIF')
        out.save(BRAND / f'{name}.webp', quality=86, format='WEBP')
        print(f'{name}: {out.size[0]}x{out.size[1]}')

    # Hero: the wheel mark over the gradient field, room for a headline on the left.
    w, h = 2400, 1500
    im = gradient(w, h).convert('RGBA')
    im = bloom(im, 1800, 350, 900, AZURE, 120)
    im = bloom(im, 2200, 1100, 800, ORCHID, 110)
    im = bloom(im, 900, 1300, 900, VIOLET, 90)
    im = bloom(im, 1750, 700, 780, ORCHID, 110)
    im = bloom(im, 1600, 640, 620, AZURE, 90)
    place_wheel(im, (1560, 760), count=7, card=(900, 600))
    save(im, 'hero', 2400)

    sq = 1600
    im = gradient(sq, sq).convert('RGBA')
    im = bloom(im, 400, 300, 700, AZURE, 120)
    im = bloom(im, 1300, 500, 680, ORCHID, 100)
    place_wheel(im, (800, 820), card=(760, 520))
    save(im, 'hero-1x1', 1600)


if __name__ == '__main__':
    sys.exit(main())
