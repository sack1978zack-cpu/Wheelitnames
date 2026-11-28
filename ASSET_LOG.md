# Asset log

Every generated image, what it was for, and the prompt used. The style bible
prefix below starts every prompt.

## Style bible prefix

> Soft 3D frosted-glass object in the style of Apple's iOS liquid glass material:
> translucent, thick polished glass with refracted gradient light inside, a thin
> bright specular edge, gentle inner glow, softly rounded edges with small radii
> (not bubble-round), subtle contact shadow beneath, studio lighting, palette of
> azure #4F7CFF, violet #7B5CFF and orchid #E55CC4 with a small amber #FFB36B
> accent, ultra clean, high detail, no text, no letters, no numbers, no logos,
> no emoji, no people, no faces, no watermark.

## Working notes

- The first approved render, `logo-mark.png`, was used as the image reference for
  every later asset. The generator supports an image reference plus a prompt, so
  consistency comes from the reference rather than from repeating adjectives.
- Only one background key produced clean mattes for the glass: flat black. The
  first attempts used magenta (#FF34FF), which collides with the orchid glass
  tones. `scripts/matte.py` now keys on luminance against a flat black field, and
  punches out enclosed holes (gear centres, lens interiors) by connected-
  component analysis so the glass reads as solid.
- The mark itself was generated on magenta and matted with the magenta path, which
  works because the mark has no enclosed transparent areas.

## Assets

| File | Purpose | Key | Notes |
| --- | --- | --- | --- |
| `brand/logo-mark.png` | The mark. Style reference for everything else. | magenta | 2048 square, transparent, 12% margin |
| `brand/logo-mark-small.png` | Simplified three-card mark for 32 to 96 px use | magenta | 1024 square, transparent |
| `brand/app-icon-1024.png` | Home screen icon, full bleed | none | Deep gradient plate with the wheel mark |
| `brand/favicon-32.png`, `brand/favicon-48.png` | Browser tabs | magenta | Derived from the small mark |
| `brand/tab-icons-sheet.png` | Source sheet: wheel, plus, magnifier, cards, gear | black | Five icons in a row |
| `brand/tabs/*.png` | The five tab icons at 512 px | black | Sliced by connected components |
| `brand/tab-practise.png` | Single replacement for the fifth icon | black | Drawn separately; the sheet's fourth slot was an unrelated shape |
| `brand/action-icons-sheet.png` | Source sheet: sixteen action icons | black | Four by four grid |
| `brand/actions/*.png` | Sliced action icons at 384 px | black | edit, bin, pin, tag, camera, close, check, shuffle, back, sort, filter, info, export, import, calendar, notebook |
| `brand/onboarding-1.png` | Meet someone | black | Two glass spheres and a name card |
| `brand/onboarding-2.png` | Note it in seconds | black | Card, plus, stopwatch ring |
| `brand/onboarding-3.png` | Find them later | black | The wheel mid-spin |
| `brand/empty-no-people.png` | Empty wheel | black | Blank card on a stand |
| `brand/empty-no-results.png` | No search results | black | Lens over scattered cards |
| `brand/empty-no-places.png` | No places yet | black | Pin over a blank map tile |
| `brand/empty-caught-up.png` | Practise finished | black | Stacked cards and a check |
| `brand/hero.png` | Home hero and social card plate | black | Wheel above a gradient horizon |
| `brand/hero-1x1.png` | Square hero variant | black | Same scene, square crop |
| `brand/bg-dark.png`, `brand/bg-light.png` | Optional background plates | none | Soft mesh gradient, no objects |
| `brand/guide-01.png` to `guide-12.png` | One still life per article | black | Card, speech shapes, knot, key, bubble, clock, lantern, hourglass, bookmark, compass, bell, lens |
| `brand/noise.png` | 256 px film-grain tile | n/a | Generated with ImageMagick noise, not the image model |

## Alt text

| File | Alt text |
| --- | --- |
| `logo-mark.png` | A wheel of translucent glass name cards fanned around an axis |
| `logo-mark-small.png` | A simplified glass wheel of three stacked cards |
| `app-icon-1024.png` | The Wheel It Names app icon: glass cards on a midnight gradient |
| `tabs/wheel.png` | Wheel |
| `tabs/add.png` | Add |
| `tabs/search.png` | Search |
| `tabs/practise.png` | Practise |
| `tabs/settings.png` | Settings |
| `onboarding-1.png` | Two glass spheres meeting, with a name card between them |
| `onboarding-2.png` | A glass card with a plus sign and a stopwatch ring |
| `onboarding-3.png` | A rotating wheel of glass cards, one lit at the front |
| `empty-no-people.png` | A blank glass card waiting on a stand |
| `empty-no-results.png` | A glass magnifier over a scatter of blank cards |
| `empty-no-places.png` | A glass map pin hovering over a blank map tile |
| `empty-caught-up.png` | A neat stack of glass cards with a check hovering above |
| `hero.png` | A wheel of glass name cards floating above a soft gradient horizon |
| `guide-01.png` | A glowing glass name card on a stand |
| `guide-02.png` | Two translucent glass speech shapes facing one another |
| `guide-03.png` | A glass knot with light caught inside its loops |
| `guide-04.png` | A glass key resting on a ledge |
| `guide-05.png` | A glass speech bubble floating above a step |
| `guide-06.png` | A glass clock with a glowing rim |
| `guide-07.png` | A glass lantern with a card inside |
| `guide-08.png` | A glass hourglass with light running through it |
| `guide-09.png` | A glass bookmark standing upright |
| `guide-10.png` | A glass compass with a soft glowing needle |
| `guide-11.png` | A glass bell with a soft glow inside |
| `guide-12.png` | A glass magnifier over a scatter of blank cards |
| `bg-dark.png` | A soft gradient of azure, violet and orchid light |
| `bg-light.png` | A pale lavender gradient with soft colour |

Decorative images that sit next to a visible text label use `alt=""` so screen
readers do not repeat the label. Images that carry meaning on their own have the
alt text above.

## Derivative pipeline

1. `scripts/matte.py single <in.png> <out.png> [margin] [size] [black|magenta]`
   for a single object.
2. `scripts/matte.py grid <in.png> <outdir> <cols> <rows> <names> [size]` to slice
   an icon sheet by connected components, so uneven placement in the sheet does
   not matter.
3. `scripts/publish-assets.mjs` exports the AVIF and WebP variants at 1x, 2x and
   3x sizes and builds the Open Graph card.
4. `scripts/audit.mjs` checks that every image referenced by a page exists.
