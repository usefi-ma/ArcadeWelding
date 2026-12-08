# Typography standard

Montserrat is the single site typeface. `assets/fonts/Montserrat-Variable.woff2` contains the full normal-style variable weight range (100–900), converted from the original local TTF without changing glyph metrics, character coverage, or variation axes. Preload this same WOFF2 once; do not add Google Fonts, static weight files, or a second font-face for individual weights. The Montserrat OFL license is retained alongside the font.

Typography tokens live in `assets/css/theme.css`. Responsive Hero sizes and line heights are centralized there at their existing breakpoints; section styles consume the tokens without redefining the scale.

| Role | Weight token | Weight |
| --- | --- | --- |
| Hero headlines | `--font-weight-hero` | 800 |
| Main section headings | `--font-weight-section-heading` | 700 |
| Section labels | `--font-weight-label` | 500 |
| Service titles | `--font-weight-service-title` | 600 |
| Project titles | `--font-weight-project-title` | 600 |
| Body text | `--font-weight-body` | 400 |
| Navigation links | `--font-weight-navigation` | 500 |
| Buttons | `--font-weight-button` | 600 |
| Highlighted statistics | `--font-weight-statistic` | 800 |

For future sections, reuse `.section-heading`, `.section-label`, `.service-title`, `.project-title`, and `.statistic-value`, or apply their corresponding size, weight, line-height, and letter-spacing tokens in component CSS. Keep layout spacing independent of typography tokens. `.theme-button` already applies the shared button typography. Do not add new sections as part of font changes.

The arrow glyph also uses Montserrat, with its previous one-em advance reserved so button dimensions do not change.
