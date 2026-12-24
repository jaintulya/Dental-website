import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Website Portfolio — 12 Live Business Websites',
    short_name: 'Web Portfolio',
    description:
      'Interactive showcase of 12 custom-designed standalone business websites across Indian service industries.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F7F4',
    theme_color: '#111110',
    icons: [
      {
        src: '/favicons/hub.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
