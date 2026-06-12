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
  title: 'Shahnai Pvt Ltd | Premium Food Manufacturer & Wholesale Supplier',
  description:
    'Shahnai Pvt Ltd is a leading manufacturer and wholesale supplier of Til Oil, Laddu Dana, Namkeen, Besan and premium Imported Dates from Gorakhpur, Uttar Pradesh. Trusted by distributors and retailers across India.',
  keywords:
    'Shahnai, til oil, sesame oil, laddu dana, namkeen, besan, imported dates, wholesale food supplier, Gorakhpur, Uttar Pradesh, edible oil manufacturer',
  authors: [{ name: 'Shahnai Pvt Ltd' }],
  openGraph: {
    title: 'Shahnai Pvt Ltd | Premium Food Manufacturer & Wholesale Supplier',
    description:
      'Premium Til Oil, Laddu Dana, Namkeen, Besan and Imported Dates for Distributors and Retailers across India.',
    url: 'https://shahnai.in',
    siteName: 'Shahnai Pvt Ltd',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shahnai Pvt Ltd',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shahnai Pvt Ltd | Premium Food Manufacturer',
    description: 'Premium food manufacturing & wholesale supply from Gorakhpur, UP.',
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
              name: 'Shahnai Pvt Ltd',
              description:
                'Premium food manufacturer and wholesale supplier of Til Oil, Laddu Dana, Namkeen, Besan and Imported Dates.',
              url: 'https://shahnai.in',
              telephone: '+91-8081585715',
              email: 'shahnai_brand@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Mirzapur, Godiyana',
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
