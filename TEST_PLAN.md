# Launchpad test plan

This portfolio prototype tests the critical business rules (readiness caps, payout calculation, and role permissions) with Vitest. Build and lint are required release checks. Manual regression covers landing CTA, role switching, the Jordan conflict resolution path, checklist completion, persistence, reset, invalid uploads, and responsive layouts at 1440, 1024, 768, and 390px.

Known limitation: this is a local, browser-only prototype; it does not provide production authentication, document parsing, external AI, or a server-side audit store. Simulated extraction is labeled in-product.
