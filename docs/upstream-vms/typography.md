> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# Typography — Universal Monitoring Design System Kit v1.1 RC

Inter is the primary family; retain the existing fallback stack. Supported weights are 400, 500, 600, 700. Use semantic role tokens in [tokens.css](../../tokens/tokens.css), with rem-based sizing. The following values assume a 16px root; do not lock the root font size or disable browser zoom.

| Role | Size px | Weight | Line px |
| --- | ---: | ---: | ---: |
| caption | 12 | 400 | 16 |
| label | 13 | 600 | 18 |
| body | 14 | 400 | 20 |
| button | 14 | 600 | 20 |
| input | 14 | 400 | 20 |
| navigation | 14 | 500 | 20 |
| data | 14 | 400 | 20 |
| data-compact | 13 | 400 | 18 |
| table-header | 12 | 600 | 16 |
| badge | 12 | 600 | 16 |
| section | 15 | 600 | 22 |
| panel | 17 | 600 | 24 |
| heading | 20 | 600 | 28 |
| page-title | 24 | 600 | 32 |
| display | 32 | 700 | 40 |
| kpi | 32 | 700 | 40 |
| chart-label | 12 | 400 | 16 |
| mobile-input | 16 | 400 | 24 |

Use all three role properties (size, weight, line) together. Headings follow document semantics, independent of visual style. Use tabular numerals for comparable numerical data when appropriate. Meaningful UI text defaults to at least 12px; decorative icon glyphs are not text and may use other sizes. Use 16px input text on coarse-pointer devices. SVG chart text scales with the viewBox; verify readability and retain the accessible data summary. Body and control sizes are the same in Light and Dark. Use localized labels; avoid clipping long text. CDN loading is retained for compatibility; local font distribution and license verification are future work.

The catalog shows the role samples. This is the approved unified scale; implementation acceptance is via visual review and browser QA, not a claim of existing WCAG compliance.
