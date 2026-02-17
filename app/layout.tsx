import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'RandomFocus - Focus with Random Timer Sessions',
    template: '%s | RandomFocus',
  },
  description:
    'Spin the wheel to choose your study time and maintain productivity. RandomFocus helps you stay focused with random timer sessions and track your progress.',
  keywords: [
    'focus timer',
    'pomodoro',
    'productivity',
    'study timer',
    'random timer',
    'focus app',
    'time management',
  ],
  authors: [{ name: 'RandomFocus' }],
  creator: 'RandomFocus',
  publisher: 'RandomFocus',
  metadataBase: new URL('https://randomfocus.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://randomfocus.app',
    title: 'RandomFocus - Focus with Random Timer Sessions',
    description:
      'Spin the wheel to choose your study time and maintain productivity.',
    siteName: 'RandomFocus',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'RandomFocus Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RandomFocus - Focus with Random Timer Sessions',
    description:
      'Spin the wheel to choose your study time and maintain productivity.',
    images: ['/images/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'RandomFocus',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Android, iOS',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description:
      'Focus with Random Timer Sessions. Spin the wheel to choose your study time and maintain productivity.',
    screenshot: [
      '/images/screenshots/Screenshot_1771300647.png',
      '/images/screenshots/Screenshot_1771300698.png',
      '/images/screenshots/Screenshot_1771300718.png',
    ],
    applicationSubCategory: 'Time Management',
    featureList: [
      'Random Time Selection',
      'Focus Timer',
      'Progress Tracking',
      'Multi-language Support',
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
