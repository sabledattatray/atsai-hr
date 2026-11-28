import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NEXORA HR - SmartHR FSM',
    short_name: 'SmartHR FSM',
    description: 'Enterprise Human Capital Management Platform & FSM Operations',
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#1E293B',
    theme_color: '#2563EB',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
