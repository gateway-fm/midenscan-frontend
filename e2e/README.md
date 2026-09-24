# End-to-end UI checks

Playwright tests for the source verification UI (account Code tab and Overview row, note Script tab, verify links). They run against a **running** MidenScan stack; nothing is started for you.

## Run against the local stack

1. Bring up the local stack from `midenscan-ops/local` (indexer, backend on :8199, frontend on :3000) with data that contains the fixtures below.
2. `npm run e2e:install` once (downloads Chromium).
3. `npm run e2e`, then `npm run e2e:report` for the HTML report.

## Configuration (environment variables)

| Variable | Default | Meaning |
|---|---|---|
| `E2E_BASE_URL` | `http://localhost:3000` | frontend under test |
| `E2E_GRAPHQL_URL` | `http://localhost:8199/graphql` | backend used to discover a standard note, an unverified note and a private account |
| `E2E_ACCOUNT` / `E2E_ACCOUNT_ID` | Walnut's testnet counter-contract fixture | account expected to be *partially* verified (Basic Wallet + custom component, 5/7) |
| `E2E_NOTE` | Walnut's testnet counter-note fixture | note expected to be verified as a custom note |
| `E2E_NETWORK_ID` | `mtst` | registry network id the verify links must carry (`mdev` for devnet) |
| `E2E_VERIFIER_ORIGIN` | Walnut's web verifier | origin the verify links must point to |

The fixed-fixture assertions (component names, 5/7 coverage) describe Walnut's fixture account; point the variables at other resources only if their shape matches.
