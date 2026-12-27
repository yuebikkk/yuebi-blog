import { Html, Head, Main, NextScript } from 'next/document';
import { assetPath, SITE_URL } from '../lib/assetPath';

export default function Document() {
  const umamiSrc =
    process.env.NEXT_PUBLIC_UMAMI_SRC ||
    (process.env.NEXT_PUBLIC_STATIC_MODE === '1' ? '' : '/umami/script.js');

  return (
    <Html lang="zh">
      <Head>
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />

        <meta property="og:site_name" content="Yuebiの博客" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="zh_CN" />
        <meta property="og:image" content={`${SITE_URL}/avatar.svg`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:image" content={`${SITE_URL}/avatar.svg`} />

        <link rel="icon" href={assetPath('/avatar.svg')} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
        <link rel="alternate" type="application/rss+xml" title="RSS Feed" href={assetPath('/rss.xml')} />
        {process.env.NODE_ENV === 'production' && umamiSrc && (
          <script defer src={umamiSrc} data-website-id="e2efd946-c058-4962-a2a1-164742492800"></script>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
} 