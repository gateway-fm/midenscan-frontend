# syntax=docker/dockerfile:1

# Pin Node to >= 22.23.2 (security release)
FROM node:22.23.2-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY ./ ./
RUN npm run build

FROM node:22.23.2-alpine AS runner

# Patch openssl (libssl3/libcrypto3) for CVE-2026-45447
# (PKCS#7/S/MIME use-after-free). Scoped upgrade to >= 3.5.7-r0; do not
# blanket `apk upgrade` and do not touch nghttp2 (separate license finding).
RUN apk add --no-cache --upgrade libssl3 libcrypto3

# npm bundles a vulnerable ip-address (< 10.3.1, GHSA-mwp4-54f8-5fhr)
# and no npm release ships the fixed version yet. The runtime only executes
# `node server.js`, so drop npm/yarn/corepack from the final image entirely.
RUN rm -rf /usr/local/lib/node_modules \
        /usr/local/bin/npm /usr/local/bin/npx \
        /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn* \
        /usr/local/bin/corepack

ENV NODE_ENV=production
WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./public/_next/static
COPY --from=builder /app/public ./public

ENV HOSTNAME="0.0.0.0"
ENTRYPOINT ["node", "server.js"]
