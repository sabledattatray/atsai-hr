import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://atsai.pro';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/lock-screen'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
