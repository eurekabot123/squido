import Header from '@/components/Header'
import Footer from '@/components/Footer'
import VideoHistory from '@/components/VideoHistory'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'history' })
  const baseUrl = 'https://sora-2-ai.com'

  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en'
    ? `${baseUrl}/my-creations`
    : `${baseUrl}/${locale}/my-creations`

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/my-creations`,
        'ja': `${baseUrl}/ja/my-creations`,
        'ko': `${baseUrl}/ko/my-creations`,
        'hi': `${baseUrl}/hi/my-creations`,
        'ru': `${baseUrl}/ru/my-creations`,
        'de': `${baseUrl}/de/my-creations`,
        'es': `${baseUrl}/es/my-creations`,
        'pt': `${baseUrl}/pt/my-creations`,
        'ar': `${baseUrl}/ar/my-creations`,
        'id': `${baseUrl}/id/my-creations`,
        'fr': `${baseUrl}/fr/my-creations`,
        'x-default': `${baseUrl}/my-creations`,
      },
    },
  }
}

export default async function HistoryPage({
  params: { locale }
}: {
  params: { locale: string }
}) {
  return (
    <main className="min-h-screen bg-black">
      <Header />

      {/* History Section */}
      <div className="pt-20">
        <VideoHistory />
      </div>

      <Footer />
    </main>
  )
}

