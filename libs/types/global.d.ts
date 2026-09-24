export {};

declare global {
  interface Window {
    __ENV__: {
      GRAPHQL_URL?: string;
      MIDEN_NETWORK?: string;
      GOOGLE_ANALYTICS?: string;
      VERIFIER_URL?: string;
    };
  }
}
