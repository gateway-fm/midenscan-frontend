import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const env = {
    GRAPHQL_URL: process.env.GRAPHQL_URL || process.env.NEXT_PUBLIC_GRAPHQL_URL,
    MIDEN_NETWORK: process.env.MIDEN_NETWORK || process.env.NEXT_PUBLIC_MIDEN_NETWORK,
    GOOGLE_ANALYTICS: process.env.GOOGLE_ANALYTICS || process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS,
    VERIFIER_URL: process.env.VERIFIER_URL || process.env.NEXT_PUBLIC_VERIFIER_URL,
  };

  return (
    <Html lang="en">
      <Head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__ENV__ = ${JSON.stringify(env)}`,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
