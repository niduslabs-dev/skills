# Studio depth recipe

Codified from the shipped Nidus Labs icons: `assets/apps/{drop,keys,pane}/icon.svg` and their small cuts. The SVGs are generated; edit the drawing code, never the outputs:

| Icon | Drawn in | Ground |
|---|---|---|
| Drop ("The Slot") | `assets/scripts/build.mjs`, `dropArt()` | dark (ink) |
| Keys (the Seal) | `assets/scripts/keys-icon.mjs` | dark (warm ink) |
| Pane ("Phone behind glass") | `assets/scripts/pane-icon.mjs` | light (paper) |

New icons follow the same recipe so the family reads as one. Colours come from `assets/tokens.json` (`ink #17161C`, `paper`, `moss #4F7A4A`, `mossOnDark #8DBB82`); the build scripts read them, so name the token in code, not the hex.

## Canvas and tile

- **Canvas** 1024 × 1024 (Apple's pre-26 macOS grid): the tile is **824 square at 100,100**, leaving room for the shadow.
- **Draw the art in a 100-unit box** and place it with `translate(100 100) scale(8.24)`. Every value below is in those units unless it says px.
- **Tile corner** `rx 22.4` (22.4 % of the side; 184.576 px at 1024). Clip all art to it with a `clipPath` of the same rect.
  (`tokens.json` `radius.iconTileRatio` 0.26 is for UI icon tiles, not app icons.)

## Light

- **One light, from the top-left.** Highlights sit top or top-left; every shadow falls down and slightly right.
- Never mix light directions between layers.

## Ground

- **Linear gradient, top lighter to bottom darker,** three stops:
  - dark ground (Drop): `#2B2A33` → `ink` at 0.55 → `#0D0C11`;
  - light ground (Pane): `#FCFCFD` → `#EEEEF1` at 0.6 → `#E0E0E2`;
  - Keys runs it diagonally (`x2=1 y2=1`): `#1a1612` → `#0f0d0b`.
- **Sheen over the ground:**
  - dark: a white linear overlay, opacity 0.10–0.16 at the top fading to 0 by 0.5–0.55;
  - light: a white radial highlight at `cx 0.28 cy 0.10 r 0.8`, opacity 0.9 → 0.

## Rim

A hairline inside the tile edge, drawn last, on top of everything:

- dark ground: white, `stroke-opacity 0.14`, `stroke-width 1.2`, rect inset 0.6, `rx 22` (Keys 21.8);
- light ground: ink, `stroke-opacity 0.12`, `stroke-width 0.8`, inset 0.4, `rx 22.2`.

## Shadows

- **Tile drop shadow** (outside the 100-unit group, in px): the same 824 rect, black, opacity 0.30–0.32, offset down 12–16 px, `feGaussianBlur stdDeviation` 14–16, filter region `x -20% y -20% width 140% height 150%`.
- **Object shadows** inside the tile: a copy of the object's shape in black, offset down-right, blurred:
  - Keys seal: `translate(2.5 3.5)`, blur 3, opacity 0.85 (heavy wax on a dark ground);
  - Pane phone: offset (0.6, 2.6), blur 2.2, opacity 0.28; glass: (1.2, 2.6), blur 2.4, opacity 0.24;
  - Drop tile: offset (1.2, 2.4), no blur, opacity 0.25.
- **Inner shadow** for a recess (Keys' well): a blurred dark ring (`stroke-width 3`, blur 1, opacity 0.55) offset up-left, clipped to the recess.

## The glyph

- **One object, centred,** filling about 60–70 % of the tile. Optical centre, not geometric: nudge it up a little if it's heavy at the bottom.
- **A slight tilt** gives life: Drop's tile −6°, Pane's glass 8°. Keep the main form upright.
- **Faces get their own top-to-bottom gradient** (Drop's face: white → `#E6E5EB`) and **a highlight band** across the top (white, opacity 0.45, the top ~40 % of the face).
- **Specular strokes** sell gloss: short white arcs or lines near the top-left edge, `stroke-linecap round`, opacity 0.45–0.8, blurred 0.5–1 (Keys) or sharp (Pane's glass edges).
- **Material gradients** (Keys' wax): radial, centre near the light (`cx 0.36 cy 0.3`), three stops from a lit tone to a deep shadow tone of the same hue.
- **Glow** for light sources (Drop's slot): a radial gradient ellipse fading to opacity 0, under the object.
- **Brand accent:** the moss seed or dot (`moss` on light, `mossOnDark` on dark) appears in each icon.

## Filters and SVG features

- Filters used: only `feGaussianBlur` (shadows, glows, specular softening). No `feDropShadow`, lighting filters or blend modes.
- Masks (Keys' keyhole, `maskUnits="userSpaceOnUse"`) and clip paths are fine for the build's renderer (resvg) but not for cairosvg. See SKILL.md, "Check".
- Define every gradient and filter id once; ids must be unique per file.

## Small sizes: the full icon scaled, never a new drawing

Rule (Jatin, 2026-12-07): every size is the full icon scaled down, 16 px included. Separate small drawings (a new tilt, new proportions, a dropped detail) read as a different app wherever macOS or another app shows the small image larger. Drop 1.0.10 shipped like that and had to be redone.

- **Every slot and file** (all 10 iconset slots, `.ico` frames, favicons, PNGs, Android, Play): render the full icon at that size. Favicons render the flat web icon the same way.
- **No separate small art** in the build. One drawing per icon (plus its flat and one-colour versions, which share the geometry).
- **Why it's fine:** at 16 px the icons stay recognisable, only slightly soft. Retina Macs draw 16 pt from the 32 px image, so the true 16 px image shows only on 1x screens and 1x browser tabs.
- **Exception, only if needed:** if one file reads too soft at 16 px on a 1x screen (usually a favicon), snap that file's edges to whole pixels with the same geometry. Never change shapes, angles or proportions. Ask first.
- **If the idea doesn't survive 16 px**, fix the full icon's design (step 1), not a small copy.
- **Check, every icon:** the full icon at 128 beside its own 32 and 16 renders, at actual size and at 8x nearest-neighbour, on light and dark. Show it on the board.
