import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import '../globals.css'
import { EditModalProvider } from '@/contexts/EditModalContext'
import { PricingModalProvider } from '@/contexts/PricingModalContext'
import { NextIntlClientProvider } from 'next-intl'
import PricingModalController from '@/components/pricing/PricingModalController'
import { getMessages, getTranslations } from 'next-intl/server'
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation'
import { ClerkProvider } from '@clerk/nextjs'
import { Inter, Outfit } from 'next/font/google'
import AppSidebar from '@/components/AppSidebar'
import LayoutShell from '@/components/LayoutShell'

// 配置字体 - 使用 swap 策略优化性能
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

// 动态生成 metadata，根据语言设置 canonical 和 hreflang
export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const baseUrl = 'https://sora-2-ai.com'

  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en'
    ? `${baseUrl}/`
    : `${baseUrl}/${locale}/`

  // 获取翻译用于默认的 title 和 description
  const t = await getTranslations({ locale, namespace: 'home' })

  return {
    metadataBase: new URL(baseUrl),
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/`,
        'ja': `${baseUrl}/ja/`,
        'ko': `${baseUrl}/ko/`,
        'hi': `${baseUrl}/hi/`,
        'ru': `${baseUrl}/ru/`,
        'de': `${baseUrl}/de/`,
        'es': `${baseUrl}/es/`,
        'pt': `${baseUrl}/pt/`,
        'ar': `${baseUrl}/ar/`,
        'id': `${baseUrl}/id/`,
        'fr': `${baseUrl}/fr/`,
        'x-default': `${baseUrl}/`,
      },
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#02040A', // 更新为 Squido 主题色
}

// 移除旧的 criticalStyles，改用 Tailwind + ClassName
export default async function RootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode
  params: { locale: string };
}) {
  // 验证语言设置
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // 获取翻译消息
  const messages = await getMessages();

  return (
    <ClerkProvider>
      <html lang={locale} className={`${inter.variable} ${outfit.variable}`}>
        <head>
          {/* Favicon and App Icons */}
          <link rel="icon" type="image/x-icon" href="/logo/logo/favicon.ico" />
          <link rel="icon" type="image/png" sizes="16x16" href="/logo/logo/favicon-16x16.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/logo/logo/favicon-32x32.png" />
          <link rel="apple-touch-icon" sizes="180x180" href="/logo/logo/apple-touch-icon.png" />
          <link rel="manifest" href="/logo/logo/site.webmanifest" />

          {/* DNS Prefetch & Preconnect for Performance */}
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://img.youtube.com" />
          <link rel="dns-prefetch" href="https://img.youtube.com" />
          <link rel="preconnect" href="https://www.youtube.com" />

          {/* Google Analytics */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-43J75XE889"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-43J75XE889');
          `}
          </Script>
        </head>
        <body className="antialiased font-sans text-foreground bg-squido-950 min-h-screen selection:bg-squido-prime/30 selection:text-white">
          {/* 🌟 背景动态光斑系统 🌟 */}
          <div className="bg-ambient-glow pointer-events-none fixed inset-0 overflow-hidden">
            <div className="glow-blob glow-blob-1"></div>
            <div className="glow-blob glow-blob-2"></div>
            <div className="glow-blob glow-blob-3"></div>
            {/* 噪点纹理 - 使用 SVG Data URI 提升性能 */}
            <div
              className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
              }}
            ></div>
          </div>

          <PricingModalProvider>
            <EditModalProvider>
              <NextIntlClientProvider messages={messages}>
                <LayoutShell>
                  {children}
                </LayoutShell>

                <PricingModalController />
              </NextIntlClientProvider>
            </EditModalProvider>
          </PricingModalProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}

