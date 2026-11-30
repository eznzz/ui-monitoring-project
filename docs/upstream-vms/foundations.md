# Foundations — VMS Design System v0.6.8 candidate

The canonical design tokens live in [`tokens/tokens.css`](https://github.com/eznzz/UI-components-vms/blob/921015d80d9503a377c28255c180cc777cddded6/tokens/tokens.css). Both the Dashboard and the component catalog load it **before** their own layout and component stylesheets.

## Shared tokens

| Token | Light | Dark |
| --- | --- | --- |
| `--vms-color-primary` | `#24518F` | `#81B4F1` |
| `--vms-color-primary-hover` | `#1B4074` | `#A4CAFA` |
| `--vms-color-on-primary` | `#FFFFFF` | `#111827` |
| `--vms-color-canvas` | `#EEF2F6` | `#111827` |
| `--vms-color-surface` | `#FFFFFF` | `#1F2937` |
| `--vms-color-border` | `#CBD5E1` | `#4B5563` |
| `--vms-color-focus` | `#24518F` | `#81B4F1` |
| `--vms-color-error` | `#B42330` | `#FFA8AE` |

## Typography and geometry

See [Typography](typography.md) for semantic roles. Shared spacing, control sizes and radius tokens are defined in the canonical CSS; geometry migration is incremental. The constitution defines scope and review requirements.

## Input
Outlined; height `--vms-input-height: 40px`, radius `--vms-input-radius: 6px`, font size `--vms-input-font-size` (14px at a 16px root), horizontal padding `12px`. Keep a visible label above each field. Support focus, error, read-only and disabled with accessible explanations.

## Usage
```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="style.css">
```

The catalog uses `../tokens/tokens.css` instead. Set `body.dark` to switch the theme in both experiences; existing JavaScript manages and persists it. Change a shared token in the canonical file rather than in either component stylesheet.

## Scope
Component-specific geometry (sidebar width, card shadow) remains local to the Dashboard. This is an early implementation and not a full accessibility compliance audit.

## Dark-theme implementation (v0.6.2)

Shared semantic values are defined in `tokens/tokens.css` on `:root` for light mode and `body.dark` for dark mode. **Component aliases that reference semantic values must be declared on `body` (or directly on the consuming component), not only on `:root`.** CSS custom properties on `:root` are resolved there; aliases resolved against light tokens can otherwise be inherited unchanged even when `body.dark` overrides the underlying tokens. Dashboard and catalog now resolve their aliases on `body`, and primary-colored marks use `--vms-color-on-primary` for readable dark-mode text.

Smoke-test both pages: switch Light → Dark → Light, reload, follow Dashboard ↔ Catalog links, and confirm that theme selection persists; check primary button contrast, sidebar active item, input backgrounds, status indicators and table rows. Full browser and assistive-technology testing remains pending.

## Extended semantic and geometry tokens

Use `--vms-color-{info,warning,success,error}` with matching `-bg` tokens; destructive actions use `--vms-color-destructive` and `--vms-color-on-destructive`. Existing primary and vessel status colors are unchanged. Selected/disabled/overlay tokens are separate from status. Panel/popover/dialog shadows are theme-aware. Icon sizes 16/20/24px and touch target 44px at reference root. Table density compact/default/comfortable uses minimum intended row sizes 32/40/48px; content may grow. Use `data-density` on `.data-table`; no mobile card conversion. Existing shell breakpoint 900px and catalog 760px are retained; narrow catalog safeguards at 480px. CSS media queries cannot reference custom properties directly. Native dialogs use the browser top layer, not a z-index competition. Token tiers: sticky 10, tooltip 50, dropdown 100, toast 200, overlay 999, sidebar 1000. Layer ordering within stacking contexts must still be tested. Remaining local dimensions and icon glyph sizes are documented migration debt; browser validation pending.
