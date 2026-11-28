import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '../context/auth-context';
import { WebMcpProvider } from '../components/WebMcpProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://atsai.pro'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'ATS AI — One Platform. Every Talent Journey.',
    template: '%s | ATS AI',
  },
  description:
    'ATS AI is a next-generation, enterprise-ready, AI-powered talent acquisition and human resource management platform designed to manage the complete employee lifecycle.',
  keywords: [
    'ATS AI',
    'Applicant Tracking System',
    'AI Recruitment',
    'HRMS',
    'Human Capital Management',
    'Payroll Automation',
    'Attendance Tracking',
    'Field Service Management',
  ],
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
