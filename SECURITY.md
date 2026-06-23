# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in GeekRemix-Starterkit, please email the maintainers directly instead of using the public issue tracker.

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if available)

## Security Practices

GeekRemix-Starterkit follows these security practices:

### Code
- No hardcoded secrets, API keys, or credentials
- Input validation at system boundaries
- Regular dependency updates via Dependabot
- TypeScript strict mode enabled
- ESLint security rules enforced

### Environment
- Sensitive values stored in `.env.local` (never committed)
- `.env.example` provided for reference
- All `.env` files in `.gitignore`

### Dependencies
- Minimal dependency footprint
- No unnecessary packages
- Regular security audits
- Dependabot enabled for automated alerts

### Optional Modules
- Auth, payments, AI, and analytics are optional
- No forced dependencies for unused features
- Clear documentation on security implications of each module

## GitHub Security Features

This repository uses:
- Secret scanning (if available)
- Dependabot alerts and auto-updates
- Branch protection with status checks
- No required signed commits (optional)

## Best Practices for Users

When using GeekRemix-Starterkit:
1. Never commit `.env` files with real secrets
2. Use environment variable injection for sensitive data
3. Review all optional modules before installation
4. Keep dependencies updated
5. Review the LICENSE and SECURITY policy

## Questions?

For security-related questions, open a discussion or contact the maintainers privately.
