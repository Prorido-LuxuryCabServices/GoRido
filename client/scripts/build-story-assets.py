"""Builds the assets for the home-page Customer Journey story (StoryScroller).

- Cuts the white Swift Dzire out of its white studio background, removes the
  ground shadow below the sill (the component draws its own), mirrors it so it
  faces right (the direction of travel), and exports it with alpha.
- Exports the two alloy rims as separate circular sprites so the component can
  spin them in sync with scroll.
- Re-encodes the four story photos as WebP.

Run from client/:  python3 scripts/build-story-assets.py
Requires: pillow, numpy, scipy
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
SRC_CAR = ROOT / 'src/CarImages/SwiftDzire_SideView.webp'
OUT = ROOT / 'public/story-journey'

# Rim centres/radii measured on the source image with a least-squares circle fit
WHEELS = {'front': (147.97, 224.91, 44.09), 'rear': (651.53, 226.15, 43.9)}
TYRE_R = 61      # outer tyre radius, used to keep the tyres below the sill line
SILL_Y = 247     # everything below this row (except tyres) is ground shadow
RIM_SPRITE_R = 47  # rim + a thin ring of tyre sidewall


def cut_body(rgb: np.ndarray) -> np.ndarray:
    h, w, _ = rgb.shape
    lum = rgb.mean(axis=2)
    sat = rgb.max(axis=2) - rgb.min(axis=2)

    # 1. Background = near-white, unsaturated pixels connected to the image border
    light = (lum > 244) & (sat < 12)
    lab, _ = ndi.label(light)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, border[border > 0])
    car = ~bg

    # 2. Drop the ground shadow / white gap under the car, keep the tyres
    yy, xx = np.mgrid[0:h, 0:w]
    tyres = np.zeros_like(car)
    for cx, cy, _ in WHEELS.values():
        tyres |= (xx - cx) ** 2 + (yy - cy) ** 2 <= TYRE_R ** 2
    car &= (yy <= SILL_Y) | tyres

    # 3. Keep the main silhouette only, fill any enclosed gaps
    lab, n = ndi.label(car)
    sizes = ndi.sum(car, lab, range(1, n + 1))
    car = lab == (np.argmax(sizes) + 1)
    car = ndi.binary_fill_holes(car)

    # 4. Remove thin burrs left by white-on-white edges, eat the 1px light fringe
    car = ndi.binary_opening(car, structure=np.ones((5, 5)))
    car = ndi.binary_erosion(car, structure=np.ones((3, 3)))
    car = ndi.gaussian_filter(car.astype(np.float32), 1.6) > 0.5  # smooth the contour

    # 5. Flatten small spikes on the roof/hood line with a median filter on the top edge
    has = car.any(axis=0)
    top = np.where(has, car.argmax(axis=0), h)
    smooth = ndi.median_filter(top, size=21, mode='nearest')
    for x in range(40, w - 40):
        if has[x] and top[x] < smooth[x] - 1:
            car[: smooth[x], x] = False

    # 6. Soft 1px edge
    alpha = ndi.gaussian_filter(car.astype(np.float32), 0.7)
    alpha = np.clip((alpha - 0.2) / 0.6, 0, 1)
    return (alpha * 255).astype(np.uint8)


def rim_sprite(rgb: np.ndarray, cx: float, cy: float) -> Image.Image:
    r = RIM_SPRITE_R
    size = 2 * r + 2
    # Resample so the rim centre lands exactly on the sprite centre
    img = Image.fromarray(rgb.astype(np.uint8))
    x0, y0 = cx - size / 2, cy - size / 2
    crop = img.transform((size, size), Image.AFFINE, (1, 0, x0, 0, 1, y0), resample=Image.BICUBIC)
    yy, xx = np.mgrid[0:size, 0:size] + 0.5
    d = np.sqrt((xx - size / 2) ** 2 + (yy - size / 2) ** 2)
    alpha = (np.clip(r - d + 0.5, 0, 1) * 255).astype(np.uint8)
    sprite = Image.fromarray(np.dstack([np.asarray(crop), alpha]), 'RGBA')
    return sprite.transpose(Image.FLIP_LEFT_RIGHT)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    rgb = np.asarray(Image.open(SRC_CAR).convert('RGB')).astype(np.float32)
    h, w, _ = rgb.shape

    alpha = cut_body(rgb)
    body = Image.fromarray(np.dstack([rgb.astype(np.uint8), alpha]), 'RGBA')
    body = body.transpose(Image.FLIP_LEFT_RIGHT)  # face right, direction of travel
    body.save(OUT / 'dzire-body.webp', 'WEBP', quality=90, method=6)

    for name, (cx, cy, _) in WHEELS.items():
        rim_sprite(rgb, cx, cy).save(OUT / f'dzire-rim-{name}.webp', 'WEBP', quality=92, method=6)
        # Position after mirroring, for the component
        print(f'{name}: centre x={(w - cx) / w * 100:.3f}% y={cy / h * 100:.3f}%  sprite d={(2 * RIM_SPRITE_R + 2) / w * 100:.3f}% of width')

    for jpg in sorted(OUT.glob('step*.jpg')):
        Image.open(jpg).convert('RGB').save(jpg.with_suffix('.webp'), 'WEBP', quality=80, method=6)

    print('car size', w, h)


if __name__ == '__main__':
    main()
