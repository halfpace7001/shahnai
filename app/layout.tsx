import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shahnai Food Products | Boondi Dana · Chana Besan · Sattu · Til Oil — Wholesale Gorakhpur',
  description:
    'Shahnai Food Products & Shanker Pyari Industries — trusted manufacturer & wholesale supplier of Boondi Dana, Chana Besan, Chana Sattu, and Pooja Til Oil from Gorakhpur, Uttar Pradesh. Since 2003. नाम विश्वास का।',
  keywords:
    'Shahnai Food Products, Shanker Pyari Industries, Boondi Dana, Chana Besan, Chana Sattu, Pooja Til Oil, Lazeez, Shri Balaji Bhog, wholesale food supplier, Gorakhpur, Uttar Pradesh, til oil manufacturer, besan wholesale',
  authors: [{ name: 'Shahnai Food Products & Shanker Pyari Industries' }],
  openGraph: {
    title: 'Shahnai Food Products | Wholesale Boondi Dana · Besan · Sattu · Til Oil',
    description:
      'Premium Boondi Dana, Chana Besan, Chana Sattu, and Pooja Til Oil for Distributors and Retailers across India. Since 2003 — नाम विश्वास का।',
    url: 'https://shahnai.in',
    siteName: 'Shahnai Food Products',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shahnai Food Products — Gorakhpur, UP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahnai Food Products | Wholesale Food Manufacturer — Gorakhpur',
    description: 'Premium food manufacturing & wholesale supply from Gorakhpur, UP. Since 2003.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Shahnai Food Products & Shanker Pyari Industries',
              description:
                'Premium food manufacturer and wholesale supplier of Boondi Dana, Chana Besan, Chana Sattu, and Pooja Til Oil. Since 2003.',
              url: 'https://shahnai.in',
              telephone: ['+91-9670998891', '+91-9415139101'],
              email: 'industriesshankerpyari2020@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Mirzapur',
                addressLocality: 'Gorakhpur',
                addressRegion: 'Uttar Pradesh',
                postalCode: '273005',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://www.instagram.com/shahnai_brand',
                'https://www.facebook.com/shahnai',
              ],
            }),
          }}
        />
      </head>
      <body className={`${poppins.className} antialiased`}>{children}</body>
    </html>
  );
}
