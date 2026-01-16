import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ResourceList from '@/components/ResourceList'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'resource' })
  const baseUrl = 'https://sora-2-ai.com'
  
  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en' 
    ? `${baseUrl}/resource`
    : `${baseUrl}/${locale}/resource`
  
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/resource`,
        'ja': `${baseUrl}/ja/resource`,
        'ko': `${baseUrl}/ko/resource`,
        'hi': `${baseUrl}/hi/resource`,
        'ru': `${baseUrl}/ru/resource`,
        'de': `${baseUrl}/de/resource`,
        'es': `${baseUrl}/es/resource`,
        'pt': `${baseUrl}/pt/resource`,
        'ar': `${baseUrl}/ar/resource`,
        'id': `${baseUrl}/id/resource`,
        'fr': `${baseUrl}/fr/resource`,
        'x-default': `${baseUrl}/resource`,
      },
    },
  }
}

export default async function ResourcePage({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}) {
  const t = await getTranslations({ locale, namespace: 'resource' })
  
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <div className="pt-32 pb-20 px-4">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              {t('title')}
            </span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <ResourceList />
      </div>
      <Footer />
    </main>
  )
}

