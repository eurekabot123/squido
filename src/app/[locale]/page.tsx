import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Sparkles, Zap, Shield, Video, Brain, Gauge, Users, Layers, ArrowRight, Image as ImageIcon } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

// 动态导入非首屏组件，减少初始加载
const VideoGenerator = dynamic(() => import('@/components/VideoGenerator'), {
  loading: () => <div className="w-full max-w-7xl mx-auto h-[500px] bg-zinc-900/50 border border-zinc-800 rounded-xl animate-pulse" />,
})

const VideoShowcase = dynamic(() => import('@/components/VideoShowcase'), {
  loading: () => <div className="py-20 px-4 bg-gradient-to-b from-black to-purple-950/20 h-96 animate-pulse" />,
})

const FAQ = dynamic(() => import('@/components/FAQ'), {
  loading: () => <div className="py-20 px-4 h-96 animate-pulse" />,
})

// New HeroGrid Component
const HeroGrid = dynamic(() => import('@/components/home/HeroGrid'), {
  loading: () => <div className="h-[500px] w-full bg-squido-bg animate-pulse" />,
})

const FloatingActionButton = dynamic(() => import('@/components/FloatingActionButton'), {
  ssr: false
})

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations('home')
  const baseUrl = 'https://sora-2-ai.com'

  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en'
    ? `${baseUrl}/`
    : `${baseUrl}/${locale}/`

  return {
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

export default async function Home() {
  const t = await getTranslations('home')
  const tFooter = await getTranslations('footer')

  const ModelHub = dynamic(() => import('@/components/home/ModelHub'), {
    loading: () => <div className="h-[600px] w-full bg-squido-bg animate-pulse" />,
  })

  const QuickTools = dynamic(() => import('@/components/home/QuickTools'), {
    loading: () => <div className="h-[400px] w-full bg-squido-bg animate-pulse" />,
  })

  const CreativePlaybooks = dynamic(() => import('@/components/home/CreativePlaybooks'), {
    loading: () => <div className="h-[800px] w-full bg-squido-bg animate-pulse" />,
  })

  const Insights = dynamic(() => import('@/components/home/Insights'), {
    loading: () => <div className="h-[600px] w-full bg-squido-bg animate-pulse" />,
  })

  const Community = dynamic(() => import('@/components/home/Community'), {
    loading: () => <div className="h-[600px] w-full bg-squido-bg animate-pulse" />,
  })

  return (
    <div className="w-full relative overflow-hidden bg-squido-black min-h-screen">
      <div className="flex-1 flex flex-col relative w-full">
        {/* Background Noise Texture */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
        />

        {/* Ambient Creative Atmosphere - Responsive Width */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[600px] bg-squido-prime/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50 animate-pulse-slow" />

        <div className="relative z-10 w-full pt-4 pb-8 px-4 md:px-6 lg:px-8 space-y-8 max-w-7xl mx-auto">

          {/* 1. Functional Bento Grid (NOW FIRST) */}
          <HeroGrid />

          {/* 2. Simplified Hero Text (NOW SECOND & SMALLER) */}
          <div className="text-left md:text-center space-y-6 pt-12 pb-16">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white">
              Squido <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-pink via-squido-orange to-squido-purple animate-gradient">AI Creation</span> <br className="md:hidden" />
              <span className="text-squido-prime">Platform</span>
            </h1>

            <p className="text-sm md:text-lg font-normal text-squido-text-dim md:max-w-2xl md:mx-auto leading-relaxed max-w-full">
              Access the world&apos;s most powerful AI models — Nano Banana, Flux, Sora 2, and Veo 3.1 — all in one unified studio.
            </p>
          </div>
        </div>
      </div>

      {/* Model Hub Section - Traffic Distribution Layer */}
      <ModelHub />

      {/* Quick Tools Section - Utility Layer */}
      <QuickTools />

      {/* Creative Playbooks Section - New Content Layer */}
      <CreativePlaybooks />

      {/* Insights Section - Content Layer */}
      <Insights />

      {/* Community Section - User Generated Content Layer */}
      <Community />

      {/* CTA Section */}
      <section className="py-32 px-4 bg-squido-black relative overflow-hidden">
        <div className="mx-auto max-w-5xl text-center relative z-10">
          <div className="relative bg-gradient-to-b from-squido-card to-squido-bg rounded-[2rem] p-12 md:p-20 overflow-hidden shadow-2xl group">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(94,92,230,0.1),transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-squido-prime/50 to-transparent" />

            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter">
                {t('cta.title')}
              </h2>
              <p className="text-sm md:text-xl text-squido-text-dim max-w-2xl mx-auto leading-relaxed px-4">
                {t('cta.description')}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-6 pt-4 md:pt-6 px-4">
                <a href="#generator" className="w-full sm:w-auto min-w-[200px] px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-squido-prime to-squido-purple text-white rounded-xl font-bold text-base md:text-lg hover:shadow-glow hover:scale-105 transition-all active:scale-95 shadow-lg">
                  {t('cta.button1')}
                </a>
                <a href="/pricing" className="w-full sm:w-auto min-w-[200px] px-6 py-3 md:px-8 md:py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-base md:text-lg transition-all hover:scale-105 active:scale-95 backdrop-blur-sm">
                  {t('cta.button2')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FloatingActionButton />
      <Footer />
    </div>
  )
}
