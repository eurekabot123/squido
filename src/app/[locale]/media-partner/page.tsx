import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ExternalLink } from 'lucide-react'

export default function MediaPartnerPage() {
  const partners = [
    {
      name: 'Video to Frames',
      url: 'https://videotoframes.com/',
      description: 'Extract frames from your videos instantly with complete privacy'
    },
    {
      name: 'Crystal Upscaler',
      url: 'https://crystalupscaler.pics/',
      description: 'AI-powered image upscaling to crystal clear quality'
    },
    {
      name: 'AI Logo Generator',
      url: 'https://www.ailogogenerator.sh/',
      description: 'Generate professional logos with AI technology'
    },
    {
      name: 'Product Shadow',
      url: 'https://productshadow.art/',
      description: 'Create stunning product shadows for your images'
    },
    {
      name: 'Nano Banana 2',
      url: 'https://nano-banana-2.art/',
      description: 'Transform text into stunning 4K art in seconds with advanced AI'
    },
    {
      name: 'MossAI Tools',
      url: 'https://mossai.org',
      description: 'Add your site to MossAI Tools to join a growing directory of AI resources'
    },
    {
      name: 'AI工具网',
      url: 'https://www.ai138.com',
      description: '精选优质AI工具导航，助力创作者高效工作'
    },
    {
      name: 'RightAI Tools Directory',
      url: 'https://right-ai.com/',
      description: 'RightAI Tools Directory'
    },
    {
      name: 'ToolsFine',
      url: 'https://toolsfine.com/success',
      description: 'Best AI Tools and AI App directory - Discover top-rated AI tools and applications'
    },
    {
      name: 'Nano Banana Pro',
      url: 'https://nano-banana-pro.org/',
      description: 'Generate vivid 4K visuals with the next-generation Nano Banana Pro AI art suite'
    },
    {
      name: 'Gemini 3 Pro',
      url: 'https://gemini3pro.space/',
      description: 'Discover curated AI resources and tools with Gemini3Pro'
    }
  ]

  return (
    <main className="min-h-screen bg-black">
      <Header />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Media Partners
            </span>
          </h1>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Tools and resources we recommend for creators
          </p>

          <div className="grid gap-6">
            {partners.map((partner) => (
              <a
                key={partner.url}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {partner.name}
                    </h2>
                    <p className="text-gray-400">
                      {partner.description}
                    </p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="https://dang.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://cdn.prod.website-files.com/63d8afd87da01fb58ea3fbcb/6487e2868c6c8f93b4828827_dang-badge.png"
                alt="Dang.ai"
                className="w-[150px] h-[54px] object-contain"
                width={150}
                height={54}
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

