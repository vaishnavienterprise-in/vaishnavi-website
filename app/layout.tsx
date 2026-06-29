import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Vaishnavi Enterprise',
  description: 'Self Adhesive Label Manufacturer in Ahmedabad',
  manifest: '/manifest.webmanifest',

  verification: {
    google: 'GxgyU5kGE8Jsf35DDbJLx-7tFdFYQEU2kMJjRZEDSaQ',
  },
};

export const viewport = {
  themeColor: '#092E20',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-gray-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
