# SoulStride brand assets

Edit the SVGs in `source/`, then regenerate every raster with the machine's Microsoft Edge (no packages):

```
node scripts/brand-render.cjs assets          # all launcher, splash, notification and Play files
node scripts/brand-render.cjs assets feature  # one job: icon, foreground, background, monochrome, splash, notification, play, favicon, feature
node scripts/brand-render.cjs sheet           # concept comparison → evidence/ang100/design/icon/concepts.png
```

The mark is a rising sun on an open page, with the single stream from the Learn path flowing toward the reader. It evolves the earlier dawn-over-pages icon and uses no scripture, Ik Onkar, Khanda or other sacred symbol as decoration.

| File | Use | Notes |
|---|---|---|
| `source/soulstride-icon.svg` | Master, 108 × 108 dp adaptive canvas | `#background` and `#foreground` groups. Foreground stays inside the 66 dp safe circle. |
| `source/soulstride-notification.svg` | Status bar glyph source | Single colour, heavier strokes for 24 dp. |
| `source/concepts/*.svg` | Concepts A–G considered | Kept for the record of the choice. |
| `icon.png` | `icon` (legacy launcher, 1024) | Central 84 of 108 units, no mask. |
| `adaptive-foreground.png` | `android.adaptiveIcon` foreground | 1024, transparent. The back layer is the solid `#08403B`. |
| `adaptive-background.png` | Optional gradient back layer | Not used in the app: the solid colour saves about 150 KB of launcher bitmaps. |
| `adaptive-monochrome.png` | Android 13 themed icon | White silhouette; the launcher tints it. |
| `splash.png` | `expo-splash-screen`, light and dark | Mark only on `#073833` / `#06302C`. |
| `notification.png` | `expo-notifications` small icon | 96 × 96 white on transparent. |
| `favicon.png` | Web favicon | 48 × 48. |
| `play/icon-512.png` | Play listing icon | 512 × 512, full bleed; Play applies its own mask. |
| `play/feature-1024x500.png` | Play feature graphic | 1024 × 500, opaque. |

Colours: deep teal `#0E5650` → `#06332F`, saffron `#FFD866` → `#FFB547`, cream `#FFF4D6`, stream mint `#94D6C6`. Wordmark set in Manrope Bold (SIL Open Font License, already bundled with the app).
