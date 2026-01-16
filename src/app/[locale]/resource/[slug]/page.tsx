import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getArticleBySlug, getAllArticleSlugs, getRelatedArticles } from '@/lib/mdx'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'

// 生成静态路径
export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs()
  
  // 为每个语言生成路径
  const locales = ['en', 'ja', 'ko', 'hi', 'ru', 'de', 'es', 'pt', 'ar', 'id', 'fr']
  const paths = locales.flatMap(locale => 
    slugs.map(slug => ({
      locale,
      slug,
    }))
  )
  
  return paths
}

// 生成元数据
export async function generateMetadata({ 
  params 
}: { 
  params: { locale: string; slug: string } 
}): Promise<Metadata> {
  // 根据 locale 读取对应语言的文章内容
  const article = await getArticleBySlug(params.slug, params.locale)
  
  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }

  const baseUrl = 'https://sora-2-ai.com'
  // 根据当前语言设置 canonical URL（自引用）
  const canonicalUrl = params.locale === 'en' 
    ? `${baseUrl}/resource/${params.slug}`
    : `${baseUrl}/${params.locale}/resource/${params.slug}`
  
  return {
    title: article.metadata.title,
    description: article.metadata.description,
    authors: article.metadata.author ? [{ name: article.metadata.author }] : undefined,
    keywords: article.metadata.tags,
    openGraph: {
      title: article.metadata.title,
      description: article.metadata.description,
      type: 'article',
      publishedTime: article.metadata.publishedAt,
      authors: article.metadata.author ? [article.metadata.author] : undefined,
      images: article.metadata.thumbnail ? [
        {
          url: article.metadata.thumbnail,
          width: 1200,
          height: 630,
          alt: article.metadata.title,
        }
      ] : undefined,
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/resource/${params.slug}`,
        'ja': `${baseUrl}/ja/resource/${params.slug}`,
        'ko': `${baseUrl}/ko/resource/${params.slug}`,
        'hi': `${baseUrl}/hi/resource/${params.slug}`,
        'ru': `${baseUrl}/ru/resource/${params.slug}`,
        'de': `${baseUrl}/de/resource/${params.slug}`,
        'es': `${baseUrl}/es/resource/${params.slug}`,
        'pt': `${baseUrl}/pt/resource/${params.slug}`,
        'ar': `${baseUrl}/ar/resource/${params.slug}`,
        'id': `${baseUrl}/id/resource/${params.slug}`,
        'fr': `${baseUrl}/fr/resource/${params.slug}`,
        'x-default': `${baseUrl}/resource/${params.slug}`,
      },
    },
  }
}

// MDX 组件配置
const components = {
  h1: (props: any) => (
    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-3xl md:text-4xl font-bold mb-4 mt-12 text-white" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="text-2xl md:text-3xl font-semibold mb-3 mt-8 text-white" {...props} />
  ),
  h4: (props: any) => (
    <h4 className="text-xl md:text-2xl font-semibold mb-2 mt-6 text-gray-200" {...props} />
  ),
  p: (props: any) => (
    <p className="text-gray-300 text-lg leading-relaxed mb-6" {...props} />
  ),
  ul: (props: any) => (
    <ul className="list-disc list-inside text-gray-300 text-lg mb-6 space-y-2 ml-4" {...props} />
  ),
  ol: (props: any) => (
    <ol className="list-decimal list-inside text-gray-300 text-lg mb-6 space-y-2 ml-4" {...props} />
  ),
  li: (props: any) => (
    <li className="text-gray-300 leading-relaxed" {...props} />
  ),
  a: (props: any) => (
    <a className="text-purple-400 hover:text-pink-400 underline transition-colors" {...props} />
  ),
  code: (props: any) => (
    <code className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-sm text-purple-300 font-mono" {...props} />
  ),
  pre: (props: any) => (
    <pre className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 mb-6 overflow-x-auto" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-purple-500 pl-6 py-2 mb-6 text-gray-300 italic bg-zinc-900/30" {...props} />
  ),
  hr: (props: any) => (
    <hr className="border-zinc-800 my-12" {...props} />
  ),
  strong: (props: any) => (
    <strong className="font-bold text-white" {...props} />
  ),
}

export default async function ArticlePage({ 
  params 
}: { 
  params: { locale: string; slug: string } 
}) {
  // 根据 locale 读取对应语言的文章内容
  const article = await getArticleBySlug(params.slug, params.locale)
  
  if (!article) {
    notFound()
  }

  // 获取相关文章（同样根据语言）
  const relatedArticles = await getRelatedArticles(params.slug, params.locale, 3)

  return (
    <main className="min-h-screen bg-black">
      <Header />
      
      <article className="pt-32 pb-20">
        {/* 文章头部 */}
        <div className="max-w-4xl mx-auto px-4 mb-12">
          {/* 面包屑导航 */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-purple-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/resource" className="hover:text-purple-400 transition-colors">
              Resource
            </Link>
            <span>/</span>
            <span className="text-gray-500">{article.metadata.title}</span>
          </div>

          {/* 分类标签 */}
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm">
              {article.metadata.type}
            </span>
            {article.metadata.tags && article.metadata.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-zinc-900/50 border border-zinc-800 rounded-full text-gray-400 text-sm">
                #{tag}
              </span>
            ))}
          </div>

          {/* 标题 */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              {article.metadata.title}
            </span>
          </h1>

          {/* 文章元信息 */}
          <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
            {article.metadata.author && (
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {article.metadata.author.charAt(0)}
                </span>
                <span>{article.metadata.author}</span>
              </div>
            )}
            {article.metadata.publishedAt && (
              <span>• {new Date(article.metadata.publishedAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            )}
            {article.metadata.readTime && (
              <span>• {article.metadata.readTime}</span>
            )}
          </div>
        </div>

        {/* 文章内容 */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-invert prose-lg max-w-none">
            <MDXRemote 
              source={article.content}
              components={components}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeHighlight],
                }
              }}
            />
          </div>
        </div>

        {/* 相关文章 */}
        {relatedArticles.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 mt-20">
            <h2 className="text-3xl font-bold text-white mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/resource/${related.slug}`}
                  className="group bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all"
                >
                  {/* 只在非 blog 类型时显示缩略图 */}
                  {related.thumbnail && related.type !== 'blog' && (
                    <div className="aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20">
                      <img 
                        src={related.thumbnail} 
                        alt={related.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2.5 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300">
                        {related.type}
                      </span>
                      {related.readTime && (
                        <span className="text-xs text-gray-500">{related.readTime}</span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {related.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA 区域 */}
        <div className="max-w-4xl mx-auto px-4 mt-20">
          <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-zinc-800 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Create Amazing Videos?
            </h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Start creating stunning AI-generated videos with Sora 2 AI today. Get 1 free video daily!
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </article>
      
      <Footer />
    </main>
  )
}

