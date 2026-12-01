# Midenscan Frontend

Midenscan is a block explorer for the [Miden](https://github.com/0xMiden) network. This repository
holds the web frontend: a Next.js application that renders blocks, transactions, accounts, notes and
nullifiers from the Midenscan GraphQL API.

Live instances: [testnet](https://testnet.midenscan.com) and [devnet](https://devnet.midenscan.com).

## Features

- Block, transaction and account pages with live updates
- Note and nullifier tracking for Miden's private-state model
- Account and note script views, with source-verification status from the Miden registry
- Faucet and asset views with token metadata
- Dark and light themes

## Tech stack

- [Next.js](https://nextjs.org/) with React
- [Relay](https://relay.dev/) as the GraphQL client, with generated types
- [Tailwind CSS](https://tailwindcss.com/)
- [Playwright](https://playwright.dev/) for end-to-end tests

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
git clone https://github.com/gateway-fm/midenscan-frontend.git
cd midenscan-frontend
npm install
```

### Configure

The app is configured through environment variables, read at build time from `NEXT_PUBLIC_*` and at
run time from `window.__ENV__` or the process environment.

| Variable | Purpose | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_GRAPHQL_URL` | Midenscan GraphQL endpoint | `https://scan-backend-testnet-miden.eu-central-8.gateway.fm/graphql` |
| `NEXT_PUBLIC_MIDEN_NETWORK` | `testnet` or `devnet`, selects branding and links | `testnet` |
| `NEXT_PUBLIC_VERIFIER_URL` | Web verifier used by "Verify" links (optional) | see `.env.development` |

`.env.development` holds working defaults for local development against a local backend. Copy it to
`.env.local` and adjust as needed.

### Run

```bash
npm run dev
```

The app is served at `http://localhost:3000`.

### Regenerate GraphQL types

After the backend schema changes:

```bash
npm run generate
```

### Build and run in production mode

```bash
npm run build
npm run start
```

### Docker

```bash
docker build -t midenscan-frontend .
docker run -p 3000:3000 \
  -e GRAPHQL_URL=https://scan-backend-testnet-miden.eu-central-8.gateway.fm/graphql \
  -e MIDEN_NETWORK=testnet \
  midenscan-frontend
```

### End-to-end tests

```bash
npm run e2e:install   # once, installs Chromium
npm run e2e
```

## Related repositories

- [midenscan-indexer](https://github.com/gateway-fm/midenscan-indexer): indexes the Miden chain into the database the API serves from.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are accepted under the Developer Certificate
of Origin.

## Security

Please report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## License

MIT, see [LICENSE](LICENSE).
