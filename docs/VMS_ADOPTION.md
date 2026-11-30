# VMS adoption — Monitoring Project

Upstream: [UI-components-vms, PR #3](https://github.com/eznzz/UI-components-vms/pull/3), [pinned revision](https://github.com/eznzz/UI-components-vms/blob/921015d80d9503a377c28255c180cc777cddded6/README.md), v1.0 RC.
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
