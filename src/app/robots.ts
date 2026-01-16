import { MetadataRoute } from 'next'

const locales = ['ja', 'ko', 'hi', 'ru', 'de', 'es', 'pt', 'ar', 'id', 'fr']

export default function robots(): MetadataRoute.Robots {
  const resourceDisallow = ['/resource']
  const localizedResourceDisallow = locales.map((locale) => `/${locale}/resource`)

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/', ...resourceDisallow, ...localizedResourceDisallow],
      },
    ],
    sitemap: 'https://sora-2-ai.com/sitemap.xml',
  }
}

