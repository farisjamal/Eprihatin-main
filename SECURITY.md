# Security Policy

## Scope

This repository contains a front-end prototype and is not suitable for processing personal data, production credentials, or real financial transactions.

## Reporting a vulnerability

Do not disclose tokens, personal data, or exploitation steps in a public issue. Use **Report a vulnerability** on the repository's Security tab. If that option is unavailable, contact the owner through their GitHub profile and request a private channel before sharing details.

Include the affected component, minimal reproduction steps, expected impact, and a suggested remediation when available.

## Secret handling

- Store local values in `.env` files ignored by Git.
- If environment configuration is introduced, commit only variable names and placeholder values in `.env.example`.
- Rotate or revoke any credential that has appeared in a commit, even if the commit is later removed.
- Run `npm run check:repo` before every push.

## Requirements before production

A production implementation requires server-side authentication and authorization, secure session management, input validation, CSRF protection, rate limiting, audit logging, appropriate encryption, a data-retention policy, and a security review of the payment integration.
