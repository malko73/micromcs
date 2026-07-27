# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| main (latest) | ✅ |
| Older versions | ❌ |

## Reporting a Vulnerability

This project is a template for static corporate site generation.
If you discover a security vulnerability in this template:

1. **Do not** open a public GitHub Issue for critical vulnerabilities.
2. Report via [GitHub Issues](https://github.com/malko73/micromcs/issues)
3. We aim to respond within 5 business days.

## Scope

- This is a **static export** (`output: 'export'`) project. No server-side code runs in production.
- The build pipeline (`CI/CD`) uses environment variables from GitHub Secrets, not hardcoded credentials.
- CMS API keys (`MICROCMS_API_KEY`) are never included in the build output (verified by CI).

## Security Measures

- **CSP enforced** via meta tag (see `app/_libs/security-policy.ts`)
- **CMS response validation** on every API call (see `app/_libs/validate-cms.ts`)
- **Rich-text sanitization** via DOMPurify (see `app/_libs/richtext-sanitizer.ts`)
- **Secret scanning** on every push via truffleHog
- **Dependabot alerts** monitored and triaged regularly
