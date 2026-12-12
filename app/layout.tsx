import type { Metadata } from 'next';
import Script from 'next/script';
import { Navbar, Footer } from '@/components/marketing/layout';
import { JsonLd } from '@/components/seo/json-ld';
import { seo } from '@/data/seo';
import { SITE_URL, SITE_NAME, OG_IMAGE, ORG_ID } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo['/'].title, template: '%s | RevUptime' },
  description: seo['/'].description,
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, title: seo['/'].title, description: seo['/'].description, locale: 'en_IN', url: '/', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: seo['/'].title, description: seo['/'].description, images: [OG_IMAGE.url] },
  icons: { icon: '/icons/favicon.svg' },
};
const siteJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: 'RevUptime Predictive Intelligence',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/revuptime-logo.png`, width: 600, height: 150 },
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description: 'RevUptime is an AI predictive-maintenance and condition-monitoring platform by Revapex AI Private Limited, Bhubaneswar, Odisha, providing vibration and temperature sensors, a gateway and explainable AI for steel, mining, cement and process plants in India.',
    parentOrganization: { '@type': 'Organization', name: 'Revapex AI Private Limited' },
    address: { '@type': 'PostalAddress', addressLocality: 'Bhubaneswar', addressRegion: 'Odisha', addressCountry: 'IN' },
    areaServed: [{ '@type': 'State', name: 'Odisha' }, { '@type': 'Country', name: 'India' }],
    knowsAbout: ['Predictive maintenance', 'Condition monitoring', 'Vibration monitoring', 'Industrial IoT', 'Reliability engineering', 'Explainable AI'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${SITE_URL}/contact`, areaServed: 'IN' },
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } },
];
const GTM_ID = 'GTM-NTD4TL7J';
const gtmScript = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <meta name="google-site-verification" content="M69gOIV1spwVedlUbBvRzHe5s5oOAFmeAGW00rM-41A" />
    <JsonLd data={siteJsonLd} />
  </head><body>{/* Google Tag Manager (noscript) */}<noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript><a className="skip-link" href="#main">Skip to content</a><Navbar />{children}<Footer /><Script id="gtm-script" strategy="afterInteractive">{gtmScript}</Script></body></html>;
}
