# Foundations — Monitoring Project — UMDS v1.1 RC

The canonical design tokens live in [`tokens/tokens.css`](../tokens/tokens.css). Both the Dashboard and the component catalog load it **before** their own layout and component stylesheets.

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

## Input
Outlined; height `--umds-input-height: 40px`, radius `--umds-input-radius: 6px`, font size `14px`, horizontal padding `12px`. Keep a visible label above each field. Support focus, error, read-only and disabled with accessible explanations.

## Usage
```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="tokens/legacy-vms.css">
<link rel="stylesheet" href="style.css">
```

The catalog uses `../tokens/tokens.css` instead. Set `body.dark` to switch the theme in both experiences; existing JavaScript manages and persists it. Change a shared token in the canonical file rather than in either component stylesheet.

## Scope
Component-specific geometry (sidebar width) remains local to the Dashboard. Permanent surfaces are flat: shadow-panel is none; only temporary overlays may use shared popover/dialog elevation. This is an early implementation and not a full accessibility compliance audit.

## Dark-theme implementation (v0.6.2)

Shared semantic values are defined in `tokens/tokens.css` on `:root` for light mode and `body.dark` for dark mode. **Component aliases that reference semantic values must be declared on `body` (or directly on the consuming component), not only on `:root`.** CSS custom properties on `:root` are resolved there; aliases resolved against light tokens can otherwise be inherited unchanged even when `body.dark` overrides the underlying tokens. Dashboard and catalog now resolve their aliases on `body`, and primary-colored marks use `--umds-color-on-primary` for readable dark-mode text.

Smoke-test both pages: switch Light → Dark → Light, reload, follow Dashboard ↔ Catalog links, and confirm that theme selection persists; check primary button contrast, sidebar active item, input backgrounds, status indicators and table rows. Full browser and assistive-technology testing remains pending.

## Current Core adoption
UMDS v1.1 RC, installed as `1.1-rc` in DESIGN_SYSTEM_VERSION.json; source `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2`. Upstream CI passed ([run 46482697729](https://github.com/eznzz/UMDS-kit/actions/runs/46482697729)). Previous consumer main baseline passed 357/357 browser tests and 33/33 pinned blobs ([run 46432846867](https://github.com/eznzz/ui-monitoring-project/actions/runs/46432846867)); new snapshot CI and manual visual/device acceptance remain pending.
See [canonical foundations](upstream-vms/foundations.md), [typography](upstream-vms/typography.md), [namespace migration](upstream-vms/namespace-migration.md). Legacy aliases are provided by tokens/legacy-vms.css, not separate values. Existing product-specific overrides are transitional; visual audit remains pending.
