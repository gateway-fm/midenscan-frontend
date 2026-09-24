import "../styles/globals.css";
import App, { AppProps, AppContext } from "next/app";
import Script from "next/script";
import Head from "next/head";
import { ThemeProvider } from "next-themes";
import { RelayEnvironmentProvider } from "react-relay";

import { Header } from "components/common/Header";
import { PageLoadProgressBar } from "components/modules/PageLoadProgressBar";
import { Footer } from "components/common/Footer";
import * as config from "libs/config";
import { useRelayEnvironment } from "libs/graphql/environment";

function MyApp({ Component, pageProps }: AppProps) {
  const relayEnvironment = useRelayEnvironment(pageProps.initialRecords);
  return (
    <ThemeProvider storageKey="MIDENSCAN_THEME" attribute="class">
      <RelayEnvironmentProvider environment={relayEnvironment}>
        <Head>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, user-scalable=no"
          />
          <meta name="coinzilla" content="41146f23c0d51000ae733c4928c92bbb" />
          <link rel="shortcut icon" href="/img/miden.ico" />
          <title>Midenscan - Miden Block Explorer</title>
          <meta
            name="description"
            content="Midenscan is a next-generation block explorer on Miden. A rollup for high-throughput, private applications."
          />
        </Head>
        <div className="dark:bg-darkBg min-h-screen">
          <Header />
          <Script
            strategy="lazyOnload"
            src={`https://www.googletagmanager.com/gtag/js?id=${config.GOOGLE_ANALYTICS}`}
          />
          <Script id="google-analyics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${config.GOOGLE_ANALYTICS}', {
              page_path: window.location.pathname,
              });
            `}
          </Script>
          {/* Simple Analytics: cookie-less and keyless; data is attributed by
              hostname, so only hostnames registered in the SA account
              (testnet.midenscan.com) show up in a dashboard. */}
          <Script src="https://scripts.simpleanalyticscdn.com/latest.js" />
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://queue.simpleanalyticscdn.com/noscript.gif"
              alt=""
              referrerPolicy="no-referrer-when-downgrade"
            />
          </noscript>
          <PageLoadProgressBar />
          <Component {...pageProps} />
          <Footer />
        </div>
      </RelayEnvironmentProvider>
    </ThemeProvider>
  );
}

MyApp.getInitialProps = async (appContext: AppContext) => {
  const appProps = await App.getInitialProps(appContext);
  return { ...appProps };
};

export default MyApp;
