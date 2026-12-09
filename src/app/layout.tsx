import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jain Signature Studio LLP | Award-Winning Interior Designer in Ghaziabad, Noida & Delhi NCR',
  description:
    'Award-winning luxury interior designer in Ghaziabad, Noida, Greater Noida & Delhi NCR. Best interior design company crafting bespoke residential and commercial interiors.',
  keywords: [
    'Award-Winning Interior Designer in Ghaziabad',
    'Luxury Interior Designer in Noida',
    'Best Interior Design Company in Delhi NCR',
    'Residential and Commercial Interior Designers in Greater Noida',
    'Jain Signature Studio LLP',
  ],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Jain Signature Studio LLP | Award-Winning Interior Designer in Ghaziabad, Noida & Delhi NCR',
    description:
      'Award-winning luxury interior designer in Ghaziabad, Noida, Greater Noida & Delhi NCR. Bespoke residential and commercial interiors.',
    type: 'website',
    siteName: 'Jain Signature Studio LLP',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'InteriorDesignStudio',
  name: 'Jain Signature Studio LLP',
  image: 'https://jainstudio.co.in/logo.svg',
  url: 'https://jainstudio.co.in',
  telephone: '+91 96434 31551',
  email: 'info@jainstudio.co.in',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'LG-08, GNB mall, Raj Nagar Extension Rd, Raj Nagar Extension',
    addressLocality: 'Ghaziabad',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201003',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '28.6946',
    longitude: '77.4384',
  },
  areaServed: ['Ghaziabad', 'Noida', 'Greater Noida', 'Delhi NCR', 'Gurgaon'],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#F5F2EC] text-[#181818] antialiased selection:bg-[#B59A70] selection:text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
