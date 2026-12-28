# Security and privacy

Join Kiln is static, with no user-entered personal information, actual administrative data, credential fields, backend, database connection, cookies, analytics, storage or external submission. Its only dynamic runtime request loads the fixed local scenarios.json. User inputs are predefined select values and checkbox state, retained in memory. External reference links need visitor activation. Browser and hosting infrastructure may keep normal request logs independent of the application.

The bounded model verifies row counts, identifiers, key types and lengths as well as exclusion IDs before joining. A right-side map preserves duplicates without executing SQL; no query language or user-provided code is evaluated. Values are rendered through textContent and native elements, not raw HTML injection. A restrictive CSP limits scripts, styles, images and connections to self and denies objects, base changes and form submissions. These controls reduce accidental risk but cannot guarantee security against compromised hosting or browser modifications.

Use a verified private reporting interface for reproducible security issues where available. Describe the affected path and fictional reproduction without sharing actual data, private records, secrets or exploit information publicly. No response interval or bounty is promised.
