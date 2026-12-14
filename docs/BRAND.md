# Brand Guidelines Reference

Extracted from [Add 8 Brand Book.pdf](../public/Add%208%20Brand%20Book.pdf) (Last Updated by Sambhav Studios).

## 1. Logo & Logomark

- **Primary Logo**: The `add8` wordmark — bold, rounded typography with an integrated `8` and two green dots above the `8`, balancing childlike playfulness with parental trust.
- **Logomark**: Standalone `8` with two green dots above it, intended for compact applications (social profile pictures, packaging seals, merchandise, app icons, stickers).
- **Safe Area**: Maintain `100 px` clear space on all sides of both the primary logo and logomark across all color variations.
- **Recommended Sizes**:
  - **Primary Logo (width)**: `625 px`, `425 px`, `125 px`
  - **Logomark (height)**: `450 px`, `250 px`, `100 px`
- **Color Variations**:
  - **Primary**: For white/light and dark backgrounds (Craving Blue wordmark + Bright Green dots on light; Sunny Custard wordmark + Bright Green dots on Craving Blue).
  - **Secondary**: Light/cream logo on colored backgrounds (such as Chocolately Mischief brown) where primary logos lack contrast.
  - **Black & White**: Monochrome wordmark (white on black or black on white) for faxing, embroidery, and single-color print.
- **Placement**:
  - Default: Top-left (`100 px` logo size, `42.5 px` margin).
  - Limited space (e.g., envelopes): Top-right.
  - Multi-page documents / constrained layouts: Bottom-right (`100 px` logo size, `42.5 px` margin).
- **Logo Usage Don'ts**: Never disproportionately scale, recolor, rotate, add drop shadows/special effects, apply gradients, or place on low-contrast backgrounds.
- **Approved Logo Assets (`public/Logo/`)**: Vector and raster exports are stored in `public/Logo/` across `SVG/`, `PNG/`, and `JPG/` (`Primary Logo_Add 8-01`–`05` and `Secondary Logo_Add 8-06`–`10`, e.g., [Primary Logo_Add 8-01.svg](../public/Logo/SVG/Primary%20Logo_Add%208-01.svg) using `#342C80`, `#FDF49B`, and `#61BB46`).

## 2. Color Palette

### Primary Colors (Brand Book)

| Name | Role | Hex (Brand Book) | Usage |
| --- | --- | --- | --- |
| **Bright Green** | Main Element (Attention Magnet) | `#61BB46` | Logo dots, key CTAs, highlights, frames |
| **Craving Blue** | Accent Color (Contrast + Authenticity) | `#342C80` | Dominant brand identity, section breaks, flavor coding, accent blocks |
| **Chocolately Mischief** | Neutral Color (Typography + Grounding) | `#351234` *(text label; swatch renders dark brown `#66322C`)* | Body text, shadow depth, fine details |
| **Vanilla Cream** | Neutral Color (Breathing Space) | `#66322C` *(printed label in PDF; swatch renders light cream)* | Backgrounds for readability, typography-heavy layouts |

> **Note on PDF hex labels**: Page 10 of `Add 8 Brand Book.pdf` prints `#351234` for Chocolately Mischief and `#66322C` for Vanilla Cream, while the visual swatches show dark brown (`#66322C`) and light cream respectively.

### Secondary Colors (Brand Book)

| Name | Hex |
| --- | --- |
| **Berry Burst** | `#CD1F4C` |
| **Peachy Punch** | `#F2613B` |
| **Sunny Custard** | `#FDF49B` |
| **Aqua Splash** | `#A3D6D9` |
| **Blueberry Milk** | `#DFDEEF` |
| **Grape Cream** | `#D5BBDA` |

### Color Balance Hierarchy

- **61%** Craving Blue
- **7%** Vanilla Cream
- **6%** Bright Green, **6%** Chocolately Mischief (brown), **6%** Berry Burst
- **4%** Peachy Punch, **4%** Sunny Custard
- **2%** Aqua Splash, **2%** Blueberry Milk, **2%** Grape Cream

## 3. Typography

### Brand Book Specification

- **Primary Headline**: **ARCO** — Line Height `100%`, Line Width `100%`, Kerning `0`, **Uppercase only**.
- **Body Text**: **Patrick Hand** — Line Height `100%`, Line Width `100%`, Kerning `0 pt`, **Sentence case only**.

## 4. Design System & Legacy Storefront Alignment

- **Canonical Brand System**: [DESIGN.md](../DESIGN.md) and [.impeccable/design.json](../.impeccable/design.json) encode the official Brand Book tokens (`#342C80` Craving Blue, `#61BB46` Bright Green, `#66322C` Chocolately Mischief, `#EDE2B8` Vanilla Cream, secondary flavor accents, and `ARCO` / `Patrick Hand` typography).
- **Legacy Storefront CSS (`src/app/globals.css`, `tailwind.config.cjs`, `src/app/fonts.css`)**: Currently retains the `add8.pugazhvi.com` reference-parity fonts (`Fredoka`, `Nunito` in `public/fonts/`) and CSS variables (`--brand-green: #0C571D`, `--brand-orange: #FD6101`, `--brand-purple: #4C1F77`, `--brand-yellow: #FEDF02`, `--brand-navy: #17154A`, `--page-bg: #FFFDF9`) until migrated to `DESIGN.md`.
