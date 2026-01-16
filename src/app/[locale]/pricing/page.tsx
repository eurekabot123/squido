import Pricing from "@/components/pricing"
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'pricing' })
  const baseUrl = 'https://sora-2-ai.com'
  
  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en' 
    ? `${baseUrl}/pricing`
    : `${baseUrl}/${locale}/pricing`
  
  return {
    title: `${t('title')} - Sora 2 AI`,
    description: t('subtitle'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/pricing`,
        'ja': `${baseUrl}/ja/pricing`,
        'ko': `${baseUrl}/ko/pricing`,
        'hi': `${baseUrl}/hi/pricing`,
        'ru': `${baseUrl}/ru/pricing`,
        'de': `${baseUrl}/de/pricing`,
        'es': `${baseUrl}/es/pricing`,
        'pt': `${baseUrl}/pt/pricing`,
        'ar': `${baseUrl}/ar/pricing`,
        'id': `${baseUrl}/id/pricing`,
        'fr': `${baseUrl}/fr/pricing`,
        'x-default': `${baseUrl}/pricing`,
      },
    },
  }
}

export default function PricingPage({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}) {
  return <Pricing />
}
