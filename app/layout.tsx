import type { Metadata } from 'next';
import './globals.css';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'VE CRM',
  description: 'Vaishnavi Enterprise CRM',

  manifest: '/manifest.json',

  icons: {
    icon: '/icon-192.png',
    apple: '/icon-192.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">

      <head>

        <meta name="theme-color" content="#092E20" />

        <link rel="apple-touch-icon" href="/icon-192.png" />

      </head>

      <body>

        {children}

        <Script id="sw-register" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function () {
                navigator.serviceWorker
                  .register('/sw.js')
                  .then(function (registration) {
                    console.log('SW registered: ', registration);
                  })
                  .catch(function (registrationError) {
                    console.log('SW registration failed: ', registrationError);
                  });
              });
            }
          `}
        </Script>

      </body>

    </html>
  );
}
