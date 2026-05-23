import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vaishnavi Enterprise CRM',
    short_name: 'Vaishnavi CRM',
    description: 'Sales and follow-up CRM for Vaishnavi Enterprise',
    start_url: '/',
    display: 'standalone',
    background_color: '#092E20',
    theme_color: '#092E20',
    icons: [
      {
        src: '/icon.svg',
        sizes: '192x192 512x512',
        type: 'image/svg+xml',
      },
    ],
  };
}
