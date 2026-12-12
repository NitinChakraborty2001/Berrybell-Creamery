# Parfait Builder — Berrybell Creamery

A standalone, zero-dependency, full-viewport (`100vw × 100dvh`) interactive strawberry parfait builder for **Berrybell Creamery**. Seven frame-chained photographic pour clips (`1920×1080`, `25 fps`, H.264) play sequentially inside a calibrated `16:9` stage as the visitor layers a 350 ml mason jar from empty glass to finished parfait.

All styles, scripts, fonts, and videos are stored locally inside `Assets/` so the experience runs completely offline with zero external network requests.

---

## Repository Structure

```text
Berrybell Creamery/
├── index.html                                      # Semantic HTML shell linking Style.css and Script.js
├── ReadMe.MD                                       # Repository documentation
└── Assets/
    ├── Favicon.png                                  # Page favicon
    ├── CSS/
    │   └── Style.css                               # Local @font-face rules, design tokens, layout, animations, responsive rules
    ├── Fonts/
    │   ├── dm-mono-400-latin-ext.woff2             # DM Mono 400 (latin-ext)
    │   ├── dm-mono-400-latin.woff2                 # DM Mono 400 (latin)
    │   ├── dm-mono-500-latin-ext.woff2             # DM Mono 500 (latin-ext)
    │   ├── dm-mono-500-latin.woff2                 # DM Mono 500 (latin)
    │   ├── instrument-serif-400-italic-latin-ext.woff2  # Instrument Serif 400 italic (latin-ext)
    │   ├── instrument-serif-400-italic-latin.woff2      # Instrument Serif 400 italic (latin)
    │   ├── instrument-serif-400-normal-latin-ext.woff2  # Instrument Serif 400 normal (latin-ext)
    │   └── instrument-serif-400-normal-latin.woff2      # Instrument Serif 400 normal (latin)
    ├── JavaScript/
    │   └── Script.js                               # Stage math, canvas jar mask, video choreography, state machine, cursor ring
    └── Videos/
        ├── 01-granola.mp4                          # Empty jar → granola base
        ├── 02-yogurt.mp4                           # + thick Greek yogurt
        ├── 03-compote.mp4                          # + strawberry-raspberry compote swirl
        ├── 04-honey.mp4                            # + raw wildflower honey drizzle
        ├── 05-cloud.mp4                            # + whipped yogurt cloud above the rim
        ├── 06-berries.mp4                          # + fresh raspberries and strawberries
        └── 07-crunch.mp4                           # + granola crumble, pistachio, and mint
```

---

## Running Locally

Because all fonts and MP4 clips are local inside `Assets/`, you can open the site in two ways:

1. **Direct file open**: open `index.html` directly in Chrome, Safari, or Firefox (`file://`).
2. **Local static server** (recommended for cross-browser parity):
   ```bash
   python3 -m http.server 8765
   ```
   Then visit `http://localhost:8765/index.html`.

No build step, package manager, or external CDN access is required.

---

## Interactive Build Sequence & Pricing

Base mason jar price starts at **$3.50**. Each step adds one fixed layer (`$10.50` full build, or `$9.80` if Step 7 is skipped):

| Step | Bar Label | Layer Name | Spec (`DM Mono`) | CTA Label | Add-on | Behind-Jar Word | Word Color | Dot / Ring Color | Layer `y` | `ml` Fill Top | Clip File |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `01 GRANOLA` | Granola | `House-made granola · 60 g` | `Add granola` | `+$1.20` | `the base` | `#b07a4a` | `#c9935a` | `77.1%` | `72.0%` | `01-granola.mp4` |
| 2 | `02 YOGURT` | Greek yogurt | `Greek yogurt · 100 g` | `Spoon in yogurt` | `+$1.40` | `greek yogurt` | `#c79aa8` | `#ffffff` (`#fbf3f5` ring) | `66.7%` | `61.0%` | `02-yogurt.mp4` |
| 3 | `03 COMPOTE` | Berry compote | `Strawberry-raspberry compote · 80 g` | `Swirl in compote` | `+$1.10` | `berry swirl` | `#b8405f` | `#b0244a` | `53.5%` | `47.5%` | `03-compote.mp4` |
| 4 | `04 HONEY` | Honey | `Raw wildflower honey · 15 g` | `Drizzle honey` | `+$0.60` | `honey` | `#c99545` | `#d6a24a` | `45.0%` | `42.0%` | `04-honey.mp4` |
| 5 | `05 CLOUD` | Yogurt cloud | `Whipped Greek yogurt · 100 g` | `Top with yogurt` | `+$1.20` | `cloud` | `#c79aa8` | `#ffffff` (`#fbf3f5` ring) | `35.6%` | `34.0%` | `05-cloud.mp4` |
| 6 | `06 BERRIES` | Fresh berries | `Raspberries + strawberries · 30 g` | `Top with berries` | `+$0.80` | `fresh berries` | `#c2405e` | `#e2557c` | `28.5%` | `24.0%` | `06-berries.mp4` |
| 7 *(opt)* | `07 FINISH` | The crunch | `Granola crumble + pistachio · 8 g` | `Scatter crunch` | `+$0.70` | `the crunch` | `#b9894f` | `#9aae5a` | `19.4%` | `19.0%` | `07-crunch.mp4` |

After Step 6, visitors can either click **Scatter crunch** (`$10.50`) or **Finish without crunch →** (`$9.80`) to advance directly to the frosted **Order Summary** receipt card. Clicking **Place order →** transitions into the **Serving…** confirmation card (`ORDER #0427`), fades out stage annotations, displays `"enjoy"` (`#c47a90`, `0.42em` tracking) behind the jar, and pushes the camera in (`1.55×` landscape / `1.35×` portrait).

---

## Architecture & Technical Details

### 1. Design Tokens (`Assets/CSS/Style.css`)
- **Palette**:
  - `--page`: `#e4c3c8` (matches video outer edges seamlessly)
  - `--wall`: `#f8e6ec`
  - `--accent`: `#d8738c`
  - `--ink`: `#3b2530`
  - `--dark`: `#2a1820`
  - `--muted`: `rgba(59, 37, 48, 0.55)`
  - `--price`: `#7a1d3a`
  - `--current-bar`: `#8b2a46`
  - `--addon-tag`: `#e2557c`
  - `--title-dot`: `#b0244a`
  - `--ml-fill`: `#a83a5a`
- **Units & Curves**:
  - `--u`: `min(1vw, 1.6vh)`
  - `--sw`: dynamic stage width in pixels set from `Script.js`
  - `--ease`: `cubic-bezier(0.22, 0.8, 0.24, 1)`
  - `--push-ease`: `cubic-bezier(0.65, 0, 0.25, 1)`
- **Typography**:
  - `Instrument Serif` (400 normal & italic) — brand wordmark, active card headings, layer names, behind-jar editorial words, prices, and receipt titles.
  - `DM Mono` (400 & 500) — specs, header step labels, preview pill, `ml` ticks, receipt rows, and add-on chips.
  - `system-ui, -apple-system, 'Segoe UI', sans-serif` — pill action buttons, skip link, and serving body copy.

### 2. Calibrated `16:9` Stage & Jar Geometry (`Assets/JavaScript/Script.js`)
Every video frame places the mason jar horizontally centered at `49.45%` of clip width (body spanning `39.6%` to `59.4%`, rim at `26.1%`, base at `83.3%`).

- **Landscape (`W / H >= 1`)**:
  - `SW = max(max(W, H * 16 / 9), W / (2 * 0.4945))`, `SH = SW * 9 / 16`.
  - If `SH > 1.12 * H`, clamps `SH = 1.12 * H`, `SW = SH * 16 / 9`, and applies a horizontal edge-fade `mask-image` (`7%`–`93%`) to `.video-stack`.
  - `SX = W / 2 - SW * 0.4945`, `SY = max((H - SH) / 2, max(60, 0.075 * H) - 0.085 * SH)`.
- **Portrait (`W / H < 1`)**:
  - `SH = min(0.66 * H, 1.2 * W)`, `SW = SH * 16 / 9`, `SX = W / 2 - SW * 0.4945`, `SY = 0.47 * H - 0.57 * SH`.
  - Applies a vertical top/bottom edge-fade `mask-image` (`10%`–`88%`) to `.video-stack`.

### 3. Behind-Jar Word & `1280×720` Canvas Cutout Mask
Because the video elements are opaque full-frame MP4s, `buildMask()` generates a `1280×720` `<canvas>` PNG mask (`destination-out` with a `3px` blur) matching the mason jar neck (`y = 188`), body (`x = 507..760`, `y = 256..601`), and a crown ellipse (`633, 170`, radii `118 × 62`). Applied to `#wordMask`, this keeps the jar and topping crown cleanly in front of the typography. During **Place order**, `#stage` scales by `k` (`1.55` landscape / `1.35` portrait) around `(49.45% SW, 20% SH)` while `#wordInner` counter-scales by `1 / k` around the same point.

### 4. Video Playback & Chaining
- Clips play at `playbackRate = 1.6` from `0.0 s` to `4.0 s` (`END_T = 4.0`), monitored via `requestVideoFrameCallback` (with `requestAnimationFrame` fallback).
- Clips `2..7` crossfade (`0.32s linear`) over the previous clip's resting frame before the older clip is hidden.
- Includes a `runId` cancellation token (preventing stale callbacks after `reset()`), a `7s` watchdog timer, and a `play().catch()` fallback to `END_T` so interrupted playback never locks the UI.

### 5. Responsive & Accessibility Behavior
- **Portrait (`max-aspect-ratio: 1/1`)**: hides tagline, counter, arc outline, node labels, and layer anatomy list; anchors the 7 step bars to the bottom (`env(safe-area-inset-bottom)`-aware) and hides them while `.receipt-on`; arranges ingredient nodes in a centered horizontal strip at `93%` stage height with an automatic collision guard that lifts the strip and active card above the bottom step bars on short screens; centers the receipt card at the bottom sliding up `40px`.
- **Short & Narrow Landscape**: hides `.tagline` (`<= 900px` wide or `<= 500px` tall), hides step labels (`<= 1180px` wide), prevents step-label overlap (`1181px+` and `<= 720px` tall), and adapts arc radius (`H < 500px`) and receipt height (`max-height` scroll guard) so landscape phones (`844×390`) fit cleanly without overlap.
- **Pointer & Keyboard**: custom `34px`/`58px` lerped cursor ring initializes only on `(hover: hover) and (pointer: fine)` after the first `mousemove`; `:hover` states are scoped to `@media (hover: hover)`; all controls support keyboard focus (`:focus-visible`) and `Enter`/`Space` activation on `#jarHit`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: shortens CSS transitions/animations to `0.01s` and jumps each step directly to `currentTime = 4.0` without hiding the UI.

---

## Original Source Asset Attribution

The local files in `Assets/Videos/` and `Assets/Fonts/` correspond directly to:
- **Fonts**: Google Fonts `Instrument Serif` (`ital@0;1`) and `DM Mono` (`wght@400;500`).
- **Videos**: 7 chained `1920×1080` H.264 clips (`hf_20261208_*.mp4`) originally hosted under `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/`.
