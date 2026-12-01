# Tenant Operator screen registry

Frontend mock only. Ten navigation destinations: OPR-01 Overview; OPR-02 Company; OPR-03 Databases; OPR-04 Provisioning; OPR-05 Services; OPR-06 Licenses; OPR-07 Backups; OPR-08 Updates; OPR-09 Audit log; OPR-10 Settings. Existing UMDS consumer shell and theme are reused. No runtime API, real identifiers, server credentials, telemetry or destructive operations. Unknown values are explicit, not simulated success. Licenses, backup/restore, release execution and settings mutations remain deferred. Audit log is limited to provisioning receipts conceptually. Browser acceptance pending.

Route: modules/operator/index.html with hash destinations. Login: modules/auth/operator/login.html. The refresh button only reports mock refresh. Company deletion protection is read-only unavailable state, not a working operation.
