import { MIDEN_NETWORK, VERIFIER_URL } from "libs/config";
import { MidenNetworkType } from "libs/types";

/** Identifies MidenScan as the origin of verifications started from the explorer. */
export const VERIFIER_SOURCE = "midenscan";

/** Network id of the verification service for the network this explorer indexes. */
export function verifierNetworkId(network: MidenNetworkType = MIDEN_NETWORK): "mm" | "mtst" | "mdev" {
  // bech32 network prefixes from miden-protocol NetworkId: mainnet "mm", testnet "mtst", devnet "mdev".
  if (network === MidenNetworkType.MAINNET) return "mm";
  return network === MidenNetworkType.DEVNET ? "mdev" : "mtst";
}

/**
 * Link to the web verifier, prefilled with the resource (hex account id or note id),
 * the network and the source, so a user can verify the resource's source code.
 */
export function buildVerifierUrl(resourceId: string): string {
  const params = new URLSearchParams({
    resource: resourceId,
    network: verifierNetworkId(),
    source: VERIFIER_SOURCE,
  });
  return `${VERIFIER_URL.replace(/\/+$/, "")}/?${params.toString()}`;
}

const SOURCE_LABELS: Record<string, string> = {
  "miden-source-code-verification-web-verifier": "web verifier",
  "miden-verify": "miden verify CLI",
  midenscan: "MidenScan",
};

/** Human label of the client that submitted a verification to the registry. */
export function formatVerificationSource(source: string | null | undefined): string | null {
  if (!source || source === "unknown") {
    return null;
  }
  return SOURCE_LABELS[source] ?? source;
}

const PACKAGE_TYPE_LABELS: Record<string, string> = {
  standard: "Standard",
  "account-component": "Account Component",
  "authentication-component": "Authentication Component",
  note: "Note",
  "note-script": "Note",
  "tx-script": "Transaction Script",
  library: "Library",
};

/** Human label of a verified package type. */
export function formatPackageType(packageType: string | null | undefined): string | null {
  if (!packageType) {
    return null;
  }
  return PACKAGE_TYPE_LABELS[packageType] ?? packageType;
}

const timestampFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** Formats a unix timestamp in seconds (as sent by the GraphQL API) for display. */
export function formatVerificationTimestamp(timestamp: number | string | null | undefined): string | null {
  if (timestamp == null) {
    return null;
  }
  const value = typeof timestamp === "number" ? timestamp : Number.parseInt(timestamp, 10);
  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }
  return timestampFormatter.format(new Date(value * 1000));
}
