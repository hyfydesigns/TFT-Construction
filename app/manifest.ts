import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'The Finishing Touch Contracting Services',
    short_name: 'Finishing Touch',
    description: 'Houston general contractor. Turn imperfections into perfections.',
    start_url: '/',
    display: 'standalone',
    background_color: '#111111',
    theme_color: '#CC0000',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
