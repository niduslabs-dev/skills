# Platform delivery

Read the section for each platform the app ships on. Facts checked against the sources at the bottom on 2026-12-07; current Apple releases are the 26 and 27 generation. Lines marked **unverified** could not be confirmed in primary docs; check them on a device before relying on them.

## Two kinds of icon file

- **Baked:** the depth is drawn into the image (the studio recipe in `depth-recipe.md`). Used where the platform shows the image as given: macOS `.icns`, Play Store, web.
- **Layered:** flat layers, and the platform adds the depth (Apple's Liquid Glass, Android's parallax and themed tint). Here a baked icon fights the system: Apple says to leave out specular highlights, drop shadows, bevels, blurs and glows, and Android says layers must not carry masks or shadows around the outline.

The same approved mark feeds both. Keep the layer art (flat, separated back to front) next to the baked SVG.

## macOS

**Today's pipeline (baked):** the 1024 SVG → `npm run build` → `<App>.iconset` (10 PNGs, 16 to 1024, small cut at 32 px and below) → `iconutil -c icns` → `<App>.icns`. Drop and Pane are SwiftPM apps with no Xcode project; they bundle the `.icns` from `Resources/`.

**On macOS 26+ the system masks the icon itself.** Apple: "In iOS, iPadOS, and macOS, icons are square, and the system applies masking"; "Irregularly shaped icons receive a system-provided background." So:

- A baked icon with its own tile, margin and shadow may be treated as irregular and placed on a grey system tile. **Unverified** whether macOS 26/27 accepts our 824-tile-on-1024 layout as-is; look at the installed app in the Dock and Finder on this Mac to see.
- **Icon Composer `.icon` is the better path on macOS 26+:** one file gives default, dark, clear and tinted, and Xcode generates images for older macOS from it at build time ("a similar-looking version", not our baked look; to keep the baked icon on old releases, keep the asset catalog instead).
- **What it would take for Drop and Pane:**
  1. split the approved art into up to four groups of flat SVG layers, back to front, no background, blur or shadow (the background colour or gradient is set in Icon Composer);
  2. compose, set Liquid Glass and the dark and mono variants in Icon Composer (a GUI app; Xcode > Open Developer Tool), save `AppIcon.icon`;
  3. compile it into the bundle. With no Xcode project that means `xcrun actool` producing `Assets.car` plus `CFBundleIconName` in `Info.plist`, keeping the `.icns` as `CFBundleIconFile` for older macOS. **Unverified**: actool's flags for `.icon` input aren't in Apple's docs; test on one app first.
- Either way, the small cut still matters for the 16 and 32 px slots on older macOS and anywhere the `.icns` is read.

## iOS and iPadOS 26+

- **Ship a layered Icon Composer `.icon`.** Canvas 1024 × 1024. Square, unmasked layers (pre-masked layers break the specular highlights and make edges jagged). Up to four groups. Vector SVG layers preferred, PNG for raster or mesh gradients; outline all text.
- **Appearances:** default, dark, clear light, clear dark, tinted light, tinted dark. The system generates any you don't design; keep core features the same across them.
- **Layer rules:** clearly defined edges (no feathering), vary opacity for depth, background as a solid or gradient set in Icon Composer (an imported background must be full-bleed and opaque).
- **A bitmap still works:** the system segments it into two layers and applies glass only to large simple shapes. Use `.icon` for control.
- **Older iOS:** Xcode generates the older images from the `.icon` automatically. To keep a different icon on older releases, stay on the asset catalog (`AppIcon` with Any, Dark and Tinted 1024 images: dark on a transparent background, tinted as greyscale).
- **Expo:** `ios.icon` accepts an Icon Composer `.icon` directory from SDK 54 (`"ios": { "icon": "./assets/app.icon" }`); dark and tinted then come from the `.icon`. It overrides the top-level `icon`. The older form is an object of `light`, `dark` and `tinted` PNGs (Splito uses this today on SDK 58). PNG icons must be exactly square, 1024, full-bleed with no transparency or rounded corners.

## Android

- **Adaptive icon** (Android 8, API 26+): `foreground` and `background` layers, plus `monochrome` for themed icons. All layers **108 × 108 dp**; the outer **18 dp** each side is for masking and motion; keep the logo inside the **66 × 66 dp** safe zone (never clipped by an OEM mask), and at least 48 × 48 dp. No masks or outline shadows on the layers. Vector or bitmap. File: `res/mipmap-anydpi-v26/ic_launcher.xml`.
- **Themed icon** (Android 13, API 33+): the launcher tints the `monochrome` layer from the wallpaper. Supply a single flat silhouette of the glyph. From Android 16 QPR 2 the system auto-themes apps that don't provide one, so provide your own to control it.
- **Legacy:** a single combined icon for pre-8 devices (Expo: `android.icon`).
- **Expo:** `android.adaptiveIcon.foregroundImage`, `backgroundColor` or `backgroundImage` (same size as the foreground), `monochromeImage`.
- **Play Store icon:** 512 × 512, 32-bit PNG, sRGB, at most 1024 KB, full square. Play applies the mask (corner radius 30 % of the size) and the drop shadow, so leave both out. Shadows and lighting **inside** the artwork are allowed, so the baked recipe fits here, minus the tile, tile shadow and rounded corners. Pick an opaque background.

## Web

- **`favicon.svg`:** the flat small cut on a tile; may switch colours with `prefers-color-scheme` (as `assets/apps/artifacts/icon.svg`).
- **`favicon.ico`** (16, 32, 48) and a 32 px PNG fallback for browsers without SVG favicons.
- **`apple-touch-icon.png`:** 180 × 180, full square (iOS rounds it), opaque.
- **Manifest icons:** 192 and 512 with `purpose: "any"`, plus a 512 `purpose: "maskable"` whose key content stays inside a centred circle of radius 40 % of the width (the outer 10 % may be cropped). `purpose: "monochrome"` exists for badges.
- The studio build already makes this set for `web/`, `apps/artifacts/` and `apps/shelf/`; copy their pattern in `build.mjs`.

## Sources

- Apple HIG, App icons (change log to 2026-10-28): https://developer.apple.com/design/human-interface-guidelines/app-icons
- Apple, Creating your app icon using Icon Composer: https://developer.apple.com/documentation/xcode/creating-your-app-icon-using-icon-composer
- Apple, Configuring your app icon (asset catalogs, dark and tinted images): https://developer.apple.com/documentation/xcode/configuring-your-app-icon
- Apple, Adopting Liquid Glass, App icons: https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass
- Apple, Safari web content, apple-touch-icon: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html
- Expo, Splash screen and app icon (SDK 54 `.icon`): https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/
- Expo, app config reference: https://docs.expo.dev/versions/latest/config/app/
- Android, Adaptive icons (updated 2026-11-13): https://developer.android.com/develop/ui/views/launch/icon_design_adaptive
- Google Play, icon design specifications (updated 2026-10-20): https://developer.android.com/distribute/google-play/resources/icon-design-specifications
- web.dev, Maskable icons: https://web.dev/articles/maskable-icon
- MDN, manifest `icons`: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons

Apple's pages render with JavaScript; read them as JSON: `https://developer.apple.com/tutorials/data/<path>.json`.
