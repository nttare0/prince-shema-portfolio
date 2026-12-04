import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <title>nttare — @nttare0 · Software Engineer</title>
        <meta
          name="description"
          content="Portfolio of nttare (@nttare0), a software engineer in Rwanda building for the web — 15 live Vercel apps, 46 public repos, 35 original projects, mostly TypeScript."
        />
        <meta property="og:title" content="nttare — @nttare0 · Software Engineer" />
        <meta
          property="og:description"
          content="Portfolio of nttare, a software engineer in Rwanda building for the web."
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
