---
name: app-icons
description: Logos and app icons from brief to shipped files. Step 1 designs the flat mark (discovery, concepts, black-first SVG, 16 px and one-colour tests, a concept checkpoint); step 2 finishes it with rich depth and delivers per platform (macOS .icns, iOS Icon Composer .icon, Android adaptive and themed icons, Play Store, favicons and web icons). Includes a library of 1,400+ real logos and scripts to audit, render and compare marks. Use whenever someone wants a logo, wordmark, monogram, brand mark, app icon or favicon designed, redesigned, critiqued or exported, or a new product needs branding, even without the word "logo".
---

# App icons

Act as a senior identity designer. A logo is an **identifier, not an explanation**: one clear idea, built with craft, proven at 16 px and in one colour. An app icon is that mark with a **finish** (depth, material, light) and the right file for each platform.

Two steps, in order. **Depth is a finish:** it never rescues a weak form, so step 2 starts only from a flat mark that passed step 1.

| The user wants… | Start at |
|---|---|
| A new logo or app icon | Step 1, then step 2 |
| Feedback on a logo or icon | `references/critique.md` |
| To modernise or replace one | `references/redesign.md`, then step 1 |
| Guidelines, sub-brands, patterns, motion | `references/identity-system.md` |
| Depth or platform files for an approved mark | Step 2 |

**Fast track** (results now, little info): ask at most five questions in one message (`references/discovery-brief.md` §2), or state assumptions and go straight to three concepts.

## Tools

Scripts live in `${CLAUDE_SKILL_DIR}/scripts/` (this folder: `~/.agents/skills/app-icons/`). Run the Python ones with the studio venv, which has cairosvg:

```bash
PY="env DYLD_FALLBACK_LIBRARY_PATH=/opt/homebrew/lib $HOME/Work/personal/niduslabs/.claude/tools/logo-venv/bin/python"
$PY ${CLAUDE_SKILL_DIR}/scripts/render_png.py a.svg --out-dir renders --size 512 --backend cairosvg
```

If the venv is gone, rebuild it: `python3 -m venv` there, then `pip install cairosvg==2.9.1`.

| Script | Use it to |
|---|---|
| `render_png.py` | Render SVG → PNG at exact sizes, always `--backend cairosvg`; `--bg` for a background; `--ico` builds a favicon.ico |
| `render_resvg.mjs` | Render with resvg, the assets build's renderer: the true look of blurs and masks (step 2). `node … in.svg out-dir --sizes 1024,128,32,16 --bg "#fff"` |
| `svg_audit.py` | Check a flat mark: live text, rasters, filters, colour count, near-miss angles, tiny details, centring |
| `concept_sheet.py` | One image per round: each concept large, at 64/32/16 px, name and one-line idea |
| `search_library.py` | Find reference logos by `--type`, `--technique`, `--geometry`, `--subject`, `--industry`; `--summary` for a category's conventions |
| `preview_sheet.py` | HTML test sheet (size ladder, backgrounds, one-colour, blur, mirror, shelf test); view it in Helium with agent-browser |

**Look at your work.** Drawing in SVG is drawing blind: render after every change and open the PNGs.

## Step 1: the flat mark

### 1. Discovery → brief
Learn the exact name, what it does, audience, 3–5 brand adjectives, competitors, constraints, decision-maker. Write a short brief (`references/discovery-brief.md` §5) with your assumptions. Adjectives become visual cues.

### 2. Research and strategy
1. See the category to avoid blending in: `search_library.py --industry <closest> --summary`, and open a few files.
2. List the category's **clichés**; they're off-limits unless given a genuinely fresh form.
3. Word map (`references/discovery-brief.md` §6): name, offering, adjectives, promise → nouns, metaphors, opposites.
4. Pick at least two candidate mark types (`references/mark-types.md` §12).

### 3. Concepts
- Write **8–12 one-sentence concepts** across mark types, each with an ownable twist. Pick the **three strongest and most different**.
- Before building, `search_library.py --subject <thing>` to avoid recreating an existing mark, and study 3–5 exemplary files using your technique.

### 4. Build in SVG, black first
- Describe the construction in words (primitives, radii, angles, grid unit), then write the SVG (`references/svg-construction.md`). `viewBox="0 0 256 256"` for symbols.
- Solid black on white. Few anchors, arcs for circles, exact angles (0/15/30/45/60/90°), consistent strokes and radii, real holes (`fill-rule="evenodd"`). Letterforms as paths, never `<text>`.
- Save each iteration (`a-v1.svg`, `a-v2.svg`) in the working folder (see "Where things go").

### 5. Test and refine (loop at least twice)
Run `svg_audit.py` on every concept, render at 256/32/16, and fix what fails. Refinements in `references/visual-techniques.md`; full list in `references/testing-checklist.md`:
- **Scale:** the idea survives 16–24 px.
- **Optical corrections:** overshoot round and pointed forms 1–3 %, fix the bone effect, centre optically.
- **Readings:** mirror, rotate 180°, view tiny.
- **Distinction:** shelf test against competitors (`preview_sheet.py --refs-industry`).
- **Craft pass:** every modified letter still reads; every junction clean; it holds up beside 3–4 exemplary library marks; it isn't simply the product drawn.

### 6. Concept checkpoint: show, then stop
Render the three with `concept_sheet.py … --greyscale --recommend N -o concepts.png`, view it, and put the concepts on a studio board (see "Where things go"). Tell the user one line per concept, your recommendation with one honest risk each, and offer step 2. **Wait for a pick.** Skip the pause only when the user said not to check in.

**Red flags to fix before showing:** clip-art literalism or clichés; unmodified stock-font initials; more than three colours without reason; details under ~1/48 of the mark; near-miss angles and lumpy curves; anything that resembles an existing logo, the library's included.

## Step 2: depth finish and delivery

### 7. Gate
The flat mark passes step 1's tests at 16 px and in one colour. Keep these two files for good; every platform needs them:
- **one-colour mark** (themed Android icon, iOS tinted and clear, web monochrome, print);
- **no small drawings**: every size, 16 px included, is the full icon scaled down. Rules: `references/depth-recipe.md`, Small sizes.

### 8. Finish with depth
Follow the studio recipe in `references/depth-recipe.md`: Apple's 1024 grid (824 tile, `rx 22.4` in a 100-unit box), one top-left light, a three-stop ground gradient with sheen, a hairline rim, a soft tile shadow, a centred glyph with its own face gradient, highlight and contact shadow. Small sizes are the same icon scaled down (no separate small drawing). Add finish in this order and stop when it reads: ground → glyph faces → shadows → highlights → rim.

Keep the art **separable into flat layers** (background, then up to four groups back to front). Layered platforms take those layers and add their own depth.

### 9. Deliver per platform
Read the platform's section in `references/platforms.md` before making its files:
- **macOS:** baked SVG → iconset → `.icns` (today's pipeline); Icon Composer `.icon` on macOS 26+.
- **iOS 26+:** Icon Composer `.icon` from the flat layers; Expo takes it in `ios.icon` from SDK 54.
- **Android:** adaptive foreground and background (108 dp, 66 dp safe zone), monochrome layer, Play 512.
- **Web:** flat `favicon.svg`, `favicon.ico`, 180 `apple-touch-icon`, 192/512 and a maskable 512.

### 9b. Every file, every place
Generate every size and format each platform needs from the build (never resize or redraw by hand), and update every place the icon is used in the same piece of work: app repos, websites, org profile, studio tiles, dashboards, store art. In the Nidus Labs studio the list of places lives in `assets` (README "App icons"); add any new place to it.

### 10. Check
Every finished icon, before it goes on a board as final:
- **Sizes:** 1024, 128, 32 and 16, all the full icon scaled down. Check the 16 and 32 at actual size and at 8x nearest-neighbour beside the 128.
- **Grounds:** on light (`--bg "#ffffff"`) and dark (`--bg "#17161C"`).
- **Mono and tinted:** the one-colour mark at the same sizes, and in Icon Composer's dark and mono previews for `.icon` files.
- **Renderer:** use cairosvg for flat marks and small cuts. For baked depth, use `render_resvg.mjs`, or the PNGs `npm run build` writes; they match `studio/<app>/icon.webp`. cairosvg gets the finish wrong:
  - **`feGaussianBlur` is ignored**, so soft shadows and glows render as hard, unblurred shapes (a grey slab under Drop's and Pane's tiles; hard shadows under Pane's phone and glass);
  - **masks break**: Keys renders as a solid brown square with only the specular arcs, because the masked full-tile rects paint unmasked and outside the tile clip.
  
  `svg_audit.py` flags filters, gradients and colour count on a baked icon. That's expected; audit the flat mark instead.

Say which checks you ran and which you couldn't.

## Where things go (studio)

Source of truth: `~/Work/personal/niduslabs/AGENTS.md`, "Design language" (and `~/Work/personal/AGENTS.md` for boards).
- Working files: `niduslabs/.claude/logos/<app>/`.
- Concepts and finishes: a studio board in `studio/<app>/boards/`, today's icon next to the proposals (pattern: `studio/artifacts/boards/logo-options.html`). Use the board, never HTML presentation pages or claude.ai artifacts.
- Approved files: `assets/apps/<app>/`, drawn in code under `assets/scripts/` from `tokens.json`; `npm run build` writes the SVGs, iconsets and web sets (`assets/README.md`, "App icons"). Never edit the outputs by hand.

## Principles

Who, what, why first. Identify, don't explain. Simple but not plain: one ownable detail. Relevant, not literal. Distinct from the category. One idea, sayable in a sentence. Works at 16 px and 16 m, in one colour. Built on a concept, not an effect. Craft matters. Defend the strategy, stay open on details. Deeper reasoning: `references/principles.md`.

## Honesty

- Trademark clearance can't be guaranteed; recommend a professional search.
- Font licences must allow logo use; say which fonts you assumed.
- Don't claim renders or tests you didn't run. Library logos are trademarks of their owners: study only, never trace.

## References

| Read | When |
|---|---|
| `references/depth-recipe.md` | Step 2: the studio's depth values and small-cut rules |
| `references/platforms.md` | Step 2: per-platform files, sizes, safe zones, sources |
| `references/discovery-brief.md` | Questions, brief template, word map |
| `references/mark-types.md` | Choosing the type of mark |
| `references/visual-techniques.md` | Geometry, grids, optical corrections, negative space |
| `references/svg-construction.md` | Writing clean SVG marks |
| `references/testing-checklist.md` | Everything to test before presenting |
| `references/color.md` / `references/typography.md` | Palette and type for the mark |
| `references/process.md` | Stage-by-stage process, final checklist |
| `references/presentation-delivery.md` | Presenting, feedback, deliverables |
| `references/identity-system.md` / `references/redesign.md` / `references/critique.md` | Systems, redesigns, critiques |
| `references/principles.md` / `references/library-guide.md` | Deeper reasoning; what's in the library |

Step 1's workflow, references, scripts and library come from an MIT-licensed upstream skill; see `LICENSE-logo-design`.
