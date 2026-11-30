> Upstream reference at `3fa101acfcae1b292bea5e927e359d6a90fe6b51`. Core-only consumer scope; Map references are upstream context, not installed or approved here. Relative links adapted to this repository. See [local constitution](../DESIGN_SYSTEM_CONSTITUTION.md) and [consumer QA](../CORE_QA.md).

# Universal Monitoring Design System Kit Constitution — v1.1 release candidate

## Scope and authority
The canonical UI source is eznzz/UMDS-kit. The system is framework-free HTML/CSS/JS and independent of WordPress, PHP, databases and application business logic. Monitoring Project and VMS Custom are consumers/reference implementations, not competing standards. Preserve the current palette, Inter, Dashboard shell, existing public classes and demo URLs. Domain rules, permissions, licenses, sector-specific formats and calculation logic are out of scope; present application-provided data through Data Table. 

## Foundations
- The canonical values live in [tokens.css](../../tokens/tokens.css). Follow [Foundations](foundations.md) and [Typography](typography.md). No competing token files or unreviewed hard-coded colors, sizes and type roles. Exceptions (icons, optical adjustments, third-party adapters) require an explicit rationale.
- Light and Dark share typography, spacing and geometry. Use semantic foreground/background pairs, especially primary/on-primary. Resolve theme-dependent aliases at the consuming scope or body.
- Use a 4px spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64 at 16px reference root), control sizes 32/40/48 and radius 6 for controls, 8 for panels, 12 for cards/modals, 999 for pills. Component-specific exceptions must be documented.
- Semantic warning/info/destructive colors, Flat UI, icon sizing, density and breakpoint policies are defined in Foundations. Apply tokens incrementally; browser verification and remaining migration are required.
- Preserve the original Sidebar/Topbar/Content shell. Extend shared patterns rather than duplicating shell logic. Breakpoints may be content-driven; document them.

## Components and patterns
- Reuse existing components first. Separate reusable CSS/JS behavior from catalog-only demos and product data. Use native semantics where possible; avoid page-specific IDs in reusable modules.
- New components have documented variants, applicable default/hover/active/focus/disabled/loading/error/empty states, keyboard and touch interaction, and both themes.
- Data Grid (existing Data Table component) is the single family for structured tabular data. Do not promote Key / Value, Grouped or Editable Table as separate components. Preserve semantic headers, density and managed horizontal scroll. Mobile card mode is not the default.
- The approved expansion is listed in [Roadmap](ROADMAP.md). Do not add unrelated families without review.
- Keep charts independent of form controls; every chart has a text equivalent. Map Visualization is a separate engine-neutral UI family; no domain-specific chart or map requirement.

## Integration and CSS
- Load tokens before base styles and components, then patterns and narrowly scoped application adapters. Avoid global overrides and unjustified !important. Maintain a single umds namespace; migration aliases must be documented.
- Components receive labels, data and callbacks from the host; never embed business data, PHP or server assumptions. Support RU/EN and long strings without clipping. Demo data are fictional.
- Consumers pin a reviewed release/commit and record the version. Do not edit consumer repositories while developing the canonical system. Adopt the manifest via a separate reviewed change preserving product architecture; migrate code only in explicit increments.

## Accessibility and quality
Target WCAG 2.2 AA; no compliance claim without testing. Verify semantics, accessible names, focus visibility and restoration, keyboard (Tab, arrows, Enter/Space, Escape as relevant), contrast, zoom/reflow, reduced motion and both themes. Target 44px touch regions where feasible. Test widths 320/360/375/390/428/600/768/1024/1280/1440/1920; verify iOS Safari and Android Chrome, especially native date controls. 
Definition of Done: token usage, documented examples, no unrelated regression, interaction tests, keyboard and theme checks, responsive tests, changelog and known limitations. Automated checks complement manual browser and assistive-technology testing. No release is deemed stable solely because documentation exists.

## Governance
Review changes via PR; record rationale and affected consumers. Keep README, docs and catalog aligned. Add changes to CHANGELOG. Existing project-specific rules remain in consumers. This release candidate consolidates the agreed policy; browser/AT validation and consumer migration remain incremental. See [Integration](integration.md) and [QA](qa.md).

## Naming and autonomous distribution
Use the full name Universal Monitoring Design System Kit in documentation; the repository is `eznzz/UMDS-kit`. The kit is industry-neutral across transportation, infrastructure, industrial and other monitoring systems. The UMDS namespace is canonical; transitional compatibility is documented in [Namespace migration](namespace-migration.md). No domain-specific statuses or business rules are normative. Consumers embed approved files locally, pin the upstream revision and record adapted files; no runtime loading from the upstream repository or Git submodules. Update upstream first, then synchronize consumers in reviewed PRs.

## Map Visualization
Follow [Map standard](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/maps.md), [Map tokens](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/map-tokens.md), [Map patterns](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/map-patterns.md) and [Map QA](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/map-qa.md). Reuse Data Grid and existing controls. Separate interface theme from basemap; use text/shape in addition to status color. Fullscreen retains map state and restores focus. Keep object information inside the map with a responsive bottom sheet and accessible registry. Host owns coordinates, tile licenses/attribution, routes, clustering, real data and business actions. Never bundle live monitoring services into the kit.

## Flat UI (normative)
Permanent surfaces (cards, panels, controls, grids, sidebar, topbar, map canvas) have no decorative shadows. Separate them with semantic surface colors, borders and spacing. Temporary overlays (dropdown, context menu, notification panel, modal, toast, map popup and mobile overlay drawer) may use the shared popover/dialog shadow only where needed. The legacy shadow-panel token remains defined as none for compatibility. Focus rings and spatial marker outlines are not elevation and must remain visible. Spacing / Radius specimens demonstrate geometry without shadows. Use Font Awesome Free 6.5.2 for UI icons. Visual approval of desktop/mobile and Light/Dark screenshots is required before consumer synchronization.

## Independent acceptance
Core (foundations, components, charts and shared shell) and Map Visualization have separate static, browser and visual review gates. Preserve all Map tests; a red Map gate does not invalidate a separately approved Core-only snapshot, but prevents full-kit stable release and Map adoption. Consumers must explicitly exclude unapproved Map files and record pinned hashes. See [QA](qa.md).

The [proposed Map Design Manifest](https://github.com/eznzz/UMDS-kit/blob/3fa101acfcae1b292bea5e927e359d6a90fe6b51/docs/MAP_DESIGN_MANIFEST.md) extends these rules for spatial compositions; it is under review and does not supersede approved Core foundations or existing release gates.
