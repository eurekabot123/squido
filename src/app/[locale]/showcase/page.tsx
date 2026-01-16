import Header from '@/components/Header'
import Footer from '@/components/Footer'
import VideoShowcase from '@/components/VideoShowcase'
import { SHOWCASE_VIDEOS } from '@/data/videoGallery'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'showcase' })
  const baseUrl = 'https://sora-2-ai.com'
  
  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en' 
    ? `${baseUrl}/showcase`
    : `${baseUrl}/${locale}/showcase`
  
    return {
      title: t('metaTitle'),
      description: t('metaDescription'),
      alternates: {
        canonical: canonicalUrl,
        languages: {
          'en': `${baseUrl}/showcase`,
          'ja': `${baseUrl}/ja/showcase`,
          'ko': `${baseUrl}/ko/showcase`,
          'hi': `${baseUrl}/hi/showcase`,
          'ru': `${baseUrl}/ru/showcase`,
          'de': `${baseUrl}/de/showcase`,
          'es': `${baseUrl}/es/showcase`,
          'pt': `${baseUrl}/pt/showcase`,
          'ar': `${baseUrl}/ar/showcase`,
          'id': `${baseUrl}/id/showcase`,
          'fr': `${baseUrl}/fr/showcase`,
          'x-default': `${baseUrl}/showcase`,
        },
      },
    }
}

export default async function ShowcasePage({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}) {
  const t = await getTranslations({ locale, namespace: 'showcase' })
  return (
    <main className="min-h-screen bg-black">
      <Header />
      
      {/* Showcase Section */}
      <div className="pt-20">
        <VideoShowcase 
          videos={SHOWCASE_VIDEOS}
          title={t('title')}
          description={t('description')}
        />
      </div>

      <Footer />
    </main>
  )
}

