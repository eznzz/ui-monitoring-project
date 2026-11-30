# Universal Monitoring Design System Kit adoption — Monitoring Project

## Current status (2026-11-30)
UMDS v1.1 RC, installed as `1.1-rc` in DESIGN_SYSTEM_VERSION.json; source `ea6a573fdb9eee6cf306370a18e395a3dcdb7fb2`. Upstream CI passed ([run 46482697729](https://github.com/eznzz/UMDS-kit/actions/runs/46482697729)). Previous consumer main baseline passed 357/357 browser tests and 33/33 pinned blobs ([run 46432846867](https://github.com/eznzz/ui-monitoring-project/actions/runs/46432846867)); new snapshot CI and manual visual/device acceptance remain pending.
The current snapshot supersedes the earlier pilot. All 33 pinned code/test blobs already match upstream. Eight upstream standards documents refreshed; existing adapted pages, native date frames, mobile behavior and product logic retained. Historical increments below retain their original status at the time of writing; current status above takes precedence.

Upstream: [Universal Monitoring Design System Kit, PR #4](https://github.com/eznzz/UMDS-kit/pull/4), [pinned revision](https://github.com/eznzz/UMDS-kit/blob/77a17f3e91f90386e5e3f4cd3409de5f107afb75/README.md), v1.0 RC.
Consumer baseline: `8788003167b1289c94e74d1732e59da97cc5690b`.
Increment A merged in PR #19. Increment B adopts the pinned token file and selected shared mp typography/spacing roles. No module behavior change.

| Increment | Scope | Status |
| --- | --- | --- |
| A | Constitution, contributor rules, upstream references | Merged (#19) |
| B | Inventory local token values, mp aliases, typography and CSS load order; migrate tokens with compatibility checks | Candidate; CI pending |
| C | Adopt standalone basic/advanced/structural/files/interaction/system/patterns modules and catalog examples; preserve local date and mobile fixes | Proposed |
| D | Migrate Data Table variants and shared shell incrementally; review existing mobile card behavior and confirmation pattern | Proposed |
| E | Consumer smoke/regression tests in both themes, module navigation, mock flows, 11 widths and physical mobile devices | Proposed |

Do not replace the existing catalog or Dashboard wholesale. Keep project-specific rules outside the upstream library. For each technical increment, record upstream revision, file diff, local adapter decisions and test evidence. Upstream checks were green (39/39 browser tests); consumer tests have not been run for this documentation change. Manual accessibility and visual baseline review remain open upstream as well.

## Documentation status
The original UI Constitution is preserved in MONITORING_UI_RULES.md. The local foundations/components documents describe currently installed assets, while upstream-vms describes the approved target standard. The upstream documentation snapshot changes relative token links to pinned upstream links because runtime tokens are not copied in this PR.

## Increment B — foundations
Pinned tokens are copied byte-for-byte from upstream. All previous token names and color values remain available; legacy input dimensions resolve to their existing reference sizes at a 16px root. Shared mp button, field, label, caption and selected spacing roles migrate first. Existing module-specific typography, shell adapters, date frames, login styling and mobile card rules are deliberately retained pending visual and functional testing. No new mp token definitions. Static inventory: 24 previous unique token names, 130 canonical names, no missing references in current CSS, no changed existing color/status values. Browser verification pending.

## Local distribution contract (PR #20)
The canonical source is maintained independently. Monitoring vendors the reviewed snapshot into its existing local paths; no submodules or runtime upstream fetches. DESIGN_SYSTEM_VERSION.json records exact files and adapted files; tests/check_vms_snapshot.py verifies Git blob hashes without network. Catalog now includes 17 new components and shared patterns; native date frame and Monitoring branding retained, catalog table uses local horizontal scrolling. Root CSS/JS synchronized. Product module behavior and existing confirmation adapter retained. Product-wide migration to every new primitive is not claimed. Browser CI now includes upstream smoke tests and consumer page-load tests; results pending. Third-party Inter and Font Awesome CDN imports remain, so full offline asset availability is not claimed.

## Approved rebranding synchronization
Upstream PR #4 merged at 77a17f3e91f90386e5e3f4cd3409de5f107afb75. All four upstream CI jobs passed. This update preserves legacy technical VMS identifiers, maritime business modules and Monitoring Project branding; only the generic catalog examples and design system documentation change. Consumer CI must run again. Existing upstream-vms path remains a compatibility documentation path.

## Historical Core pilot
Pinned 3fa101acfcae1b292bea5e927e359d6a90fe6b51; upstream run 46414228597 Core passed. Merged in PR #21; consumer main CI passed; visual approval pending. Local native date frames, branding, mobile adapters, business modules and permissions retained. Compatibility alias stylesheet imported locally.
