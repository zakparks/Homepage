import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en-US">
        <Head>
          <meta
            name="keyword"
            content="portfolio, developer, software engineer, javascript, typescript, react, nextjs, angular, dotnet, c#"
          />
          <link rel="manifest" href="/manifest.json" />

          <link rel="icon" href="/favicon.ico" />

          {/* Open Graph Meta Tags */}
          <meta property="og:title" content="Zachary Parks - Developer" />
          <meta
            property="og:description"
            content="Portfolio, resume, and information for Zachary Parks, a Pittsburgh, PA based developer."
          />
          <meta property="og:image" content="https://zakparks.dev/images/og.png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="Zachary Parks, Full-Stack Developer" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta property="og:url" content="https://zakparks.dev" />
          <meta property="og:type" content="website" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
