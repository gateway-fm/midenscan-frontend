// Test data and GraphQL helpers for the e2e suite.
//
// The static fixtures default to the resources Walnut verified on testnet (mtst):
// a counter-contract account (Basic Wallet + custom component, custom auth) and a
// counter-note. Everything else (a standard note, an unverified note, a private
// account) is discovered through the GraphQL API so the suite does not depend on
// particular chain data.

export const E2E = {
  baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
  graphqlURL: process.env.E2E_GRAPHQL_URL ?? "http://localhost:8199/graphql",
  /** Bech32 address of the verified fixture account. */
  account: process.env.E2E_ACCOUNT ?? "mtst1ar00p6fmvu4rjyt68tc4yrrqguh55ssx",
  /** Hex id of the same account, as the verify link must carry it. */
  accountId: process.env.E2E_ACCOUNT_ID ?? "0xdef0e93b672a39117a3af1520c6047",
  /** Note id of the verified fixture note. */
  note:
    process.env.E2E_NOTE ??
    "0x7c6f75aeedeca77ef95c2ac95b69c59a064c30ab037a46a843b0f5a7dc0f6a30",
  /** Registry network id the explorer's network maps to. */
  networkId: process.env.E2E_NETWORK_ID ?? "mtst",
  verifierOrigin:
    process.env.E2E_VERIFIER_ORIGIN ??
    "https://miden-source-code-verification-web-verifier.walnut.dev",
};

export async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch(E2E.graphqlURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) {
    throw new Error(`GraphQL ${E2E.graphqlURL} responded with ${response.status}`);
  }
  const payload = (await response.json()) as { data?: T; errors?: { message: string }[] };
  if (payload.errors?.length) {
    throw new Error(`GraphQL errors: ${payload.errors.map((e) => e.message).join("; ")}`);
  }
  return payload.data as T;
}

export type RecentNote = {
  note_id: string;
  note_type: string;
  verified_note: { name: string; is_custom: boolean } | null;
};

/** First public note among the most recent ones that matches the predicate. */
export async function findPublicNote(
  predicate: (note: RecentNote) => boolean,
  limit = 50
): Promise<RecentNote | null> {
  const data = await gql<{ notes: { edges: { node: RecentNote }[] } }>(
    `query($first: Int!) {
      notes(first: $first, input: { order_by: desc, sort_by: timestamp }) {
        edges { node { note_id note_type verified_note { name is_custom } } }
      }
    }`,
    { first: limit }
  );
  return data.notes.edges.map((e) => e.node).find((n) => n.note_type === "Public" && predicate(n)) ?? null;
}

/** Bech32 address of a recently deployed private account, if any. */
export async function findPrivateAccount(limit = 50): Promise<string | null> {
  const data = await gql<{ accounts: { edges: { node: { account_bech: string; account_type: string } }[] } }>(
    `query($first: Int!) {
      accounts(first: $first, input: { order_by: desc, sort_by: deployed_at_timestamp }) {
        edges { node { account_bech account_type } }
      }
    }`,
    { first: limit }
  );
  return data.accounts.edges.map((e) => e.node).find((a) => a.account_type === "Private")?.account_bech ?? null;
}

/** Parses a verify link and returns its query parameters. */
export function verifierParams(href: string) {
  const url = new URL(href);
  return {
    origin: url.origin,
    resource: url.searchParams.get("resource"),
    network: url.searchParams.get("network"),
    source: url.searchParams.get("source"),
  };
}
