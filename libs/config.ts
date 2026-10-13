import assert from "assert";
import { MidenNetworkType } from "libs/types";

function getEnv(
  runtimeKey: string,
  buildTimeKey: string,
  required: boolean = true
): string | undefined {
  const windowEnv = typeof window !== "undefined" ? (window as any).__ENV__ : undefined;
  const serverOverride =
    typeof window === "undefined" && runtimeKey === "GRAPHQL_URL"
      ? process.env.SERVER_GRAPHQL_URL
      : undefined;
  const value = serverOverride || windowEnv?.[runtimeKey] || process.env[runtimeKey] || process.env[buildTimeKey] || 
    (buildTimeKey === "NEXT_PUBLIC_GRAPHQL_URL" ? process.env.NEXT_PUBLIC_GRAPHQL_URL : undefined) ||
    (buildTimeKey === "NEXT_PUBLIC_MIDEN_NETWORK" ? process.env.NEXT_PUBLIC_MIDEN_NETWORK : undefined) ||
    (buildTimeKey === "NEXT_PUBLIC_GOOGLE_ANALYTICS" ? process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS : undefined) ||
    (buildTimeKey === "NEXT_PUBLIC_VERIFIER_URL" ? process.env.NEXT_PUBLIC_VERIFIER_URL : undefined);
  
  if (required && !value) {
    if (typeof window !== "undefined") {
      console.warn(`The ${runtimeKey} or ${buildTimeKey} environment variable is missing at runtime.`);
    }
    // Return empty string to allow build to proceed. 
    // In production runtime, the window.__ENV__ or process.env will have the value.
    return "";
  }
  return value;
}

export const GRAPHQL_URL = getEnv("GRAPHQL_URL", "NEXT_PUBLIC_GRAPHQL_URL")!;

// specify which miden network
const MIDEN_NETWORK_RAW = getEnv("MIDEN_NETWORK", "NEXT_PUBLIC_MIDEN_NETWORK")!;

export let MIDEN_NETWORK: MidenNetworkType = MidenNetworkType.TESTNET;
if (MIDEN_NETWORK_RAW === "testnet" || MIDEN_NETWORK_RAW === "") {
  MIDEN_NETWORK = MidenNetworkType.TESTNET;
} else if (MIDEN_NETWORK_RAW === "devnet") {
  MIDEN_NETWORK = MidenNetworkType.DEVNET;
} else if (MIDEN_NETWORK_RAW === "mainnet") {
  MIDEN_NETWORK = MidenNetworkType.MAINNET;
} else {
  assert.fail("Invalid value from MIDEN_NETWORK");
}

// web verifier of the Miden source code verification service; "Verify" links send users there
export const DEFAULT_VERIFIER_URL =
  "https://miden-source-code-verification-web-verifier.walnut.dev";
export const VERIFIER_URL =
  getEnv("VERIFIER_URL", "NEXT_PUBLIC_VERIFIER_URL", false) || DEFAULT_VERIFIER_URL;

// REVIEW_OPENSOURCE: REMOVE
export const GOOGLE_ANALYTICS = getEnv(
  "GOOGLE_ANALYTICS",
  "NEXT_PUBLIC_GOOGLE_ANALYTICS",
  false
);
