# Fonts

Official Allopneus brand fonts. Ship them with any artwork that uses this system.

## Families

| Role | Family | Weights shipped |
|---|---|---|
| **Display / headlines** | **Sculpin** (Fontfabric) | 300 Light, 400 Regular, 500 Medium, 700 Bold, 800 Black — each with italic |
| **Body / UI** | **Open Sans** (Steve Matteson) | 300 Light, 400 Regular, 600 SemiBold, 700 Bold, 800 ExtraBold — each with italic |
| **Mono / code** | JetBrains Mono | Loaded from Google Fonts (400/500) |

## Loading

Both are self-hosted from this folder via `@font-face` rules in `../colors_and_type.css`. No Google Fonts / CDN dependency for Sculpin or Open Sans — everything works offline.

```css
/* already wired up in colors_and_type.css — just import that file */
@import url("colors_and_type.css");
```

Then use the token stacks:

```css
.headline { font-family: var(--font-display); font-weight: 800; }
.body     { font-family: var(--font-body);    font-weight: 400; }
```

## Licensing

**Sculpin is a commercial font.** It is licensed by Allopneus for production use on allopneus.com and its presentation template. Before shipping a file bundle externally, confirm the usage is within the existing license (or acquire a new one at https://www.fontfabric.com/fonts/sculpin/).

**Open Sans** is under the Open Font License — free to ship.

## Files

All files are renamed to a consistent `Family-Style.ext` scheme. Variable / Condensed / Hebrew cuts that shipped with the upload were intentionally dropped — the system uses the static cuts listed in the weights table above.
