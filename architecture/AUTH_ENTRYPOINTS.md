# Authentication entrypoints — frontend screen registry

Status: frontend design baseline, 2026-12-01. Supersedes the single-login proposal in AUTH_AND_ROUTING.md for entrypoint design only. No production authentication or deployment changes.

## Independent entrypoints

| Screen ID | Context | Logical route | Prototype path |
| --- | --- | --- | --- |
| AUTH-01 | Central Platform | /central/ | modules/auth/central/login.html |
| AUTH-02 | Tenant Operator | /operator/ | modules/auth/operator/login.html |
| AUTH-03 | Tenant Application | /workspace/ | modules/auth/tenant/login.html |
| AUTH-04 | Reviewer invitation | /central/reviewer/accept | modules/auth/central/invitation.html |
| AUTH-05 | First Admin invitation | /workspace/ (invitation state) | modules/auth/tenant/invitation.html |

Routes describe application entrypoints, not production origins. Prototype paths are implemented as static mock screens; browser and manual acceptance pending.

Central Platform: login, password and six-digit MFA; platform administrators and reviewers share an entrypoint but have different permission-driven navigation. Tenant Operator: local operator username and password, independent technical administration context. Tenant Application: login, password and six-digit MFA; display server-provided company context read-only, with loading and unavailable states. Company administration, office and vessel workspaces are target permission-driven destinations, not role choices on the login form.

Reviewer invitation: setup authenticator, new password and confirmation, MFA code, success/pending approval and invalid/unavailable invitation states. First Admin invitation: begin MFA enrollment, set password and validate MFA code, success and return to login. Use synthetic placeholders only; never persist real credentials, invitation tokens or MFA secrets in the prototype.

## Other states

Session check, invalid credentials, invalid MFA, rate limit, unavailable service, expired session, forbidden route and missing company context. Account recovery and password-reset web flows require separate confirmation; do not present them as implemented. Remote Operator and Remote Application login remain unconfirmed future scope; machine synchronization is not an interactive login.

Use the existing pinned UMDS and shared components; preserve keyboard access and responsive layouts. No automatic authentication or role escalation based on client input, URL or demo role selection. No live hosts, internal configuration, private code or operational data in this public repository.

## Acceptance

Three independently accessible mock login pages, two mock onboarding experiences, distinct navigation contexts, shared UI foundations, no actual authentication requests. Existing single login remains legacy demo until replacement is reviewed. Test all routes, errors, keyboard interaction, mobile layouts and absence of credential persistence.
