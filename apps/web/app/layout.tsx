import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '../context/auth-context';
import { WebMcpProvider } from '../components/WebMcpProvider';
import { BRAND, SEO } from '@atsai/config';

const inter = Inter({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B132B',
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.primaryDomain),
  alternates: {
    canonical: '/',
  },
  title: {
    default: SEO.defaultTitle,
    template: '%s | ATS AI',
  },
  description: SEO.defaultDescription,
  keywords: [...SEO.keywords],
  applicationName: BRAND.name,
  authors: [{ name: BRAND.legalName, url: BRAND.primaryDomain }],
  creator: BRAND.legalName,
  publisher: BRAND.legalName,
  category: 'Business Software',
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
  openGraph: {
    type: 'website',
    locale: SEO.openGraph.locale,
    url: BRAND.primaryDomain,
    siteName: SEO.openGraph.siteName,
    title: SEO.openGraph.title,
    description: SEO.openGraph.description,
  },
  twitter: {
    card: 'summary_large_image',
    site: SEO.twitter.site,
    creator: SEO.twitter.handle,
    title: SEO.openGraph.title,
    description: SEO.openGraph.description,
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WebMcpProvider />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
