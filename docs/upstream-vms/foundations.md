> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# Foundations — Universal Monitoring Design System Kit v1.1 RC

The canonical design tokens live in [`tokens/tokens.css`](../../tokens/tokens.css). Both the Dashboard and the component catalog load it **before** their own layout and component stylesheets.

## Shared tokens

| Token | Light | Dark |
| --- | --- | --- |
| `--umds-color-primary` | `#24518F` | `#81B4F1` |
| `--umds-color-primary-hover` | `#1B4074` | `#A4CAFA` |
| `--umds-color-on-primary` | `#FFFFFF` | `#111827` |
| `--umds-color-canvas` | `#EEF2F6` | `#111827` |
| `--umds-color-surface` | `#FFFFFF` | `#1F2937` |
| `--umds-color-border` | `#CBD5E1` | `#4B5563` |
| `--umds-color-focus` | `#24518F` | `#81B4F1` |
| `--umds-color-error` | `#B42330` | `#FFA8AE` |

## Typography and geometry

See [Typography](typography.md) for semantic roles. Shared spacing, control sizes and radius tokens are defined in the canonical CSS; geometry migration is incremental. The constitution defines scope and review requirements.

## Input
Outlined; height `--umds-input-height: 40px`, radius `--umds-input-radius: 6px`, font size `--umds-input-font-size` (14px at a 16px root), horizontal padding `12px`. Keep a visible label above each field. Support focus, error, read-only and disabled with accessible explanations.

## Usage
```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="style.css">
```

The catalog uses `../tokens/tokens.css` instead. Set `body.dark` to switch the theme in both experiences; existing JavaScript manages and persists it. Change a shared token in the canonical file rather than in either component stylesheet.

## Scope
Component-specific geometry (sidebar width) remains local to the Dashboard. This is an early implementation and not a full accessibility compliance audit.

## Dark-theme implementation (v0.6.2)

Shared semantic values are defined in `tokens/tokens.css` on `:root` for light mode and `body.dark` for dark mode. **Component aliases that reference semantic values must be declared on `body` (or directly on the consuming component), not only on `:root`.** CSS custom properties on `:root` are resolved there; aliases resolved against light tokens can otherwise be inherited unchanged even when `body.dark` overrides the underlying tokens. Dashboard and catalog now resolve their aliases on `body`, and primary-colored marks use `--umds-color-on-primary` for readable dark-mode text.

Smoke-test both pages: switch Light → Dark → Light, reload, follow Dashboard ↔ Catalog links, and confirm that theme selection persists; check primary button contrast, sidebar active item, input backgrounds, status indicators and table rows. Browser smoke tests exist; full manual and assistive-technology testing remains pending.

## Extended semantic and geometry tokens

Use `--umds-color-{info,warning,success,error}` with matching `-bg` tokens; destructive actions use `--umds-color-destructive` and `--umds-color-on-destructive`. Existing primary and legacy status colors are unchanged. Selected/disabled/overlay tokens are separate from status. Permanent surfaces are flat; optional popover/dialog shadows are theme-aware. Icon sizes 16/20/24px and touch target 44px at reference root. Table density compact/default/comfortable uses minimum intended row sizes 32/40/48px; content may grow. Use `data-density` on `.data-table`; no mobile card conversion. Existing shell breakpoint 900px and catalog 760px are retained; narrow catalog safeguards at 480px. CSS media queries cannot reference custom properties directly. Native dialogs use the browser top layer, not a z-index competition. Token tiers: sticky 10, tooltip 50, dropdown 100, toast 200, overlay 999, sidebar 1000. Layer ordering within stacking contexts must still be tested. Remaining local dimensions and icon glyph sizes are documented migration debt; browser validation pending.

## Spacing and radius specimens
Spacing and radius demonstrate geometry independently, without decorative shadow. Ordinary catalog fields, panels, cards and pills use boundaries and surface colors; do not infer an elevation requirement from radius. The panel shadow token resolves to none in both themes for compatibility. Popover/dialog shadows are reserved for temporary overlays. Focus rings are accessibility indicators, not decorative elevation.
