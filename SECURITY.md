# SECURITY.md — Security, Privacy & Content Safety

## Core Safeguards Implemented

1. **Zero Exposed Secrets:** No API keys, OAuth secrets, GitHub personal access tokens, or admin credentials exist anywhere in client bundles or source code.
2. **Restricted Document Guard (`npm run validate:content`):** Automated build/CI checks block unapproved restricted documents from `src/content/` and `public/`. The owner-approved Delimitation publication is allowed only at the exact paths and SHA-256 fingerprints recorded in `publication-approvals.json`. The original PDF, cover and publication entry were approved for release on 3 December 2026. Changed files or additional restricted drafts remain blocked.
3. **No Fake Client-Side Auth:** `/admin/` does not use hardcoded passwords or fake JavaScript gates. Stage B editing uses real GitHub OAuth once configured.
4. **Consent-Aware Analytics & Media:** GA4 and third-party media iframes remain dormant unless consented to or explicitly loaded by the visitor.
5. **Safe External Links & Iframes:** All `target="_blank"` links include `rel="noopener noreferrer"`; YouTube embeds use `youtube-nocookie.com`; Innovation Lab iframes use strict `sandbox` attributes and opt-in per project.

## Operational Rule for Unpublished Confidential Files

- **Never commit confidential or embargoed PDFs to a public GitHub repository**, even with `status: "draft"`. Keep them in a private local folder or private encrypted storage until officially approved for public release.
- Run `npm audit` periodically and update dependencies cleanly via pull requests.
