# 🎂 Birthday Scroll Sequence — Setup Guide

A premium, scroll-driven birthday website inspired by Apple/Stark Industries cinematic sequences.
Built with **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scroll.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your image frames (see below)
# public/frames/frame_0001.jpg ... frame_0150.jpg

# 3. Run dev server
npm run dev
```

---

## 📸 What Images to Create

The canvas renders a sequence of **150 JPEG frames** located at:
```
public/
  frames/
    frame_0001.jpg
    frame_0002.jpg
    ...
    frame_0150.jpg
```

### Image Sequence Ideas (pick one theme)

| Theme | What to render |
|---|---|
| **Space / Nebula** | A journey through a star field zooming into a glowing nebula. Ideal for the "ethereal" aesthetic. |
| **Candle flame** | A slow macro zoom into a flame, bokeh particles floating up. |
| **Flower bloom** | A flower opening from bud to full bloom (time-lapse style). |
| **Smoke / mist** | Ethereal white/gold smoke drifting upward on a dark background. |
| **Crystal / light** | Light refracting through a crystal, casting rainbow caustics. |
| **Ocean at night** | A calm ocean surface reflecting moonlight, slowly brightening to sunrise. |

### How to Generate Frames

**Option A — AI Image Generation (Recommended)**
Use any video-to-frames workflow:
1. Generate a ~5-second video in Runway ML, Sora, Kling, or Pika
2. Export as 150 frames using FFmpeg:
   ```bash
   ffmpeg -i your_video.mp4 -vf fps=30,scale=1920:1080 public/frames/frame_%04d.jpg -q:v 3
   ```

**Option B — Blender / 3D render**
Render 150 frames of a 3D animation (e.g. rotating crystalline object, particle system).

**Option C — Test Placeholder Frames**
Run the included Python script:
```bash
pip install Pillow
python generate_test_frames.py
```
This generates gradient placeholder frames so you can see the scroll mechanic working immediately.

### Image Specs
| Property | Value |
|---|---|
| Format | JPEG (quality 80–90) |
| Resolution | 1920 × 1080 (or 2560 × 1440 for retina) |
| File size target | < 150 KB per frame (total < 20 MB) |
| Naming | `frame_0001.jpg` through `frame_0150.jpg` |

---

## 🔧 Customisation

### Change the text overlays
Edit `components/ScrollOverlays.tsx` — the `MILESTONES` array.
Each milestone has:
- `scrollStart` / `scrollEnd` — when it appears (0–1, percent of total scroll)
- `content` — any React JSX
- `position` — `"center"` | `"upper"` | `"lower"`

### Change the number of frames
In `app/page.tsx`, change `<BirthdayCanvas totalFrames={150} />` to match your actual frame count.

### Personalise the final section
Edit `components/FinalSection.tsx` — replace `[Your Name]` and the message text.

### Scroll container height
In `app/page.tsx`, change `height: "500vh"` — taller = slower / more cinematic scroll.

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `next` | Framework |
| `react` + `react-dom` | UI library |
| `framer-motion` | Text overlay animations |
| `@studio-freight/lenis` | Buttery smooth scrolling |

---

## Performance Tips

- **Compress frames** — run `jpegoptim --max=85 public/frames/*.jpg`
- **WebP conversion** — ~40% smaller: `cwebp -q 80 frame_0001.jpg -o frame_0001.webp` (update src paths)
- **Preloading** — The canvas preloads all frames on mount. For very large sequences, consider lazy-loading surrounding frames only.

---

## File Structure

```
app/
  layout.tsx          ← Root layout, imports globals.css
  page.tsx            ← Main page (scroll container + components)
  globals.css         ← Tailwind base + custom utilities

components/
  BirthdayCanvas.tsx  ← Canvas + rAF render loop
  ScrollOverlays.tsx  ← Framer Motion text milestones
  LenisProvider.tsx   ← Smooth scroll wrapper
  FinalSection.tsx    ← Post-sequence message section

public/
  frames/             ← Put your frame_0001.jpg → frame_0150.jpg here

generate_test_frames.py  ← Optional: generates placeholder frames
tailwind.config.ts
next.config.js
package.json
```# terminal-animation
