import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title:
    'Label Manufacturer in Ahmedabad | Barcode, Roll Form & Hologram Labels',

  description:
    'Vaishnavi Enterprise is a leading label manufacturer in Ahmedabad offering barcode labels, roll form labels, hologram labels, pharmaceutical labels, food labels, cosmetic labels and custom self adhesive stickers.',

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
