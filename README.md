# Playwright 4-Layer CI/CD Quality Gates

A sanitized reference architecture demonstrating a **4-layer quality gate pipeline** (Pre-commit -> Local -> CI -> Post-deploy) for TypeScript web applications and REST APIs. Built to catch logic regressions, auth bypasses, and OpenAPI schema drift early—including automated guardrails for AI-assisted PRs.

## Architecture

```text
[1. Pre-commit]       [2. Local Gate]        [3. CI Matrix]              [4. Post-deploy]
  Typecheck + Lint ->  Contract + Unit    ->  Parallel E2E (3 browsers) -> Smoke + Health Gate
```

| Layer | Purpose | Key Checks |
| :--- | :--- | :--- |
| **1. Pre-commit** | Fast feedback (<15s) | TypeScript strict check, lint, secret scan |
| **2. Local** | Catch contract drift pre-push | OpenAPI schema validation, API negative/auth tests |
| **3. CI** | Parallel cross-browser confidence | Playwright E2E across Chromium, Firefox, WebKit |
| **4. Post-deploy** | Verify live environment | Non-destructive smoke suite + rollback trigger |

## Project Structure

```text
.
├── .github/workflows/quality-gates.yml   # Parallelized 4-stage GitHub Actions pipeline
├── playwright.config.ts                  # Cross-browser matrix & trace-on-failure config
├── src/pages/LoginPage.ts                # Typed Page Object Model example
└── tests/
    ├── api/openapi-contract.spec.ts      # API contract & auth boundary checks
    └── e2e/auth-flow.spec.ts             # Cross-browser E2E flow with POM
```

## Quick Start

```bash
npm install
npx playwright install --with-deps
npm run test:all
```

## Author

**Ramesh Aravind** — Senior SDET | Automation Engineer | CI/CD Quality  
Portfolio: https://ramesharavindapril.github.io/sdet-portfolio/  
GitHub: https://github.com/ramesharavindapril
