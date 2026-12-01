# Fleet MVP.01 — frontend alignment

Status: proposed frontend implementation, 2026-12-01. This is a local prototype specification, not a backend API contract or production acceptance.

## Scope

- Preserve the existing tenant shell, pinned UMDS snapshot, licensing boundaries and extended Ship Particulars schema.
- Use an immutable opaque vessel ID for routes, records and user assignments. IMO is an optional attribute, not an identity.
- Accept an absent IMO. When supplied, require seven ASCII digits, reject all-zero values and validate the check digit. This is not registry verification.
- Check nonempty IMO uniqueness within the demo company, including archived records. Database enforcement and correction policy are outside frontend scope.
- Preserve existing local records and assignments during migration. Resolve legacy IMO links only when they uniquely identify a vessel; never silently guess ambiguous links.
- Keep the existing extended Ship Particulars as a prototype; do not claim that its fields are implemented by the backend.
- Preserve the previously agreed inactive initial state, explicit activation, archive/restore semantics and module access boundaries as target behavior. Do not claim these are implemented until tested.
- Keep Equipment as a future scope; no invented API.

## Delivery and acceptance

1. Migrate identity and references together, preserving legacy links where unambiguous.
2. Align form validation and documentation.
3. Update directory, lifecycle and assignments in separate reviewed increments.
4. Verify existing records, two vessels without IMO, invalid check digits, duplicate IMO, changed IMO with unchanged identity, tenant isolation, mobile layouts and regression tests.
5. No production data, private source code or backend configuration in this public repository.

Until corresponding implementation and CI acceptance, existing screens remain unchanged. This document supersedes the earlier mandatory-IMO proposal for the planned frontend increment only.
