'use client'

import { ArrowRight, BarChart3, Scale, BookOpen } from 'lucide-react'

interface Article {
    id: string
    title: string
    category: string
    summary: string
    image: string // Placeholder gradient or comparison URL
    date: string
    readTime: string
    isFeatured?: boolean
}

const articles: Article[] = [
    {
        id: 'sora2-vs-veo3',
        title: 'Sora 2 vs Veo 3.1: The Ultimate Physics Comparison',
        category: 'Benchmark',
        summary: 'We stress-tested both models with complex fluid dynamics and particle simulations. The results might surprise you.',
        image: 'bg-gradient-to-r from-squido-prime/20 to-squido-purple/20', // Split screen illusion
        date: 'Oct 12, 2026',
        readTime: '8 min read',
        isFeatured: true
    },
    {
        id: 'nano-vs-flux',
        title: 'Nano Banana vs Flux Pro',
        category: 'Head-to-Head',
        summary: 'Comparing prompt adherence and text rendering capabilities in the latest image generators.',
        image: 'bg-gradient-to-br from-squido-cyan/10 to-emerald-500/10',
        date: 'Oct 10, 2026',
        readTime: '5 min read'
    },
    {
        id: 'prompt-guide',
        title: 'Advanced Camera Control in Veo 3.1',
        category: 'Tutorial',
        summary: 'Mastering the new camera motion parameters for cinematic directing.',
        image: 'bg-gradient-to-br from-squido-orange/10 to-red-500/10',
        date: 'Oct 08, 2026',
        readTime: '6 min read'
    }
]

export default function Insights() {
    return (
        <section className="py-24 px-4 bg-squido-black relative overflow-hidden">

            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div className="space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                            Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-cyan to-emerald-400">Benchmarks</span>
                        </h2>
                        <p className="text-squido-text-dim text-xs md:text-base font-normal">
                            Compare speed, quality, and cost benchmarks to select the best model.
                        </p>
                    </div>

                    {/* Right Side: View All */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto hidden md:flex">
                        <button className="group flex items-center gap-2 text-xs font-bold text-squido-text-dim hover:text-white transition-colors uppercase tracking-wider">
                            View All Reports
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Insights Grid: Mobile 2-Col optimized */}
                <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-8">
                    {/* Featured Article - Full Width on Mobile (col-span-2) */}
                    <div className="col-span-2 lg:col-span-7 group cursor-pointer">
                        <div className="relative h-[280px] md:h-[500px] rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card transition-all hover:shadow-2xl hover:-translate-y-2 duration-500">
                            <div className={`absolute inset-0 ${articles[0].image}`} />
                            {/* Fake split screen line */}
                            <div className="absolute inset-0 flex">
                                <div className="w-1/2 h-full border-r border-white/10 bg-black/20" />
                                <div className="w-1/2 h-full bg-black/40" />
                            </div>
                            {/* VS Badge */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black flex items-center justify-center z-10 shadow-glow group-hover:scale-110 transition-transform font-black text-white italic text-lg md:text-xl">
                                VS
                            </div>

                            <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                                <div className="flex items-center gap-2 md:gap-4 mb-2 md:mb-4 text-[10px] md:text-xs font-bold uppercase tracking-wider">
                                    <span className="text-squido-prime bg-squido-prime/10 px-1.5 py-0.5 md:px-2 md:py-1 rounded">{articles[0].category}</span>
                                    <span className="text-squido-text-dim">{articles[0].date}</span>
                                    <span className="text-squido-text-dim hidden md:inline">•</span>
                                    <span className="text-squido-text-dim hidden md:inline">{articles[0].readTime}</span>
                                </div>
                                <h3 className="text-xl md:text-4xl font-black text-white mb-2 md:mb-4 leading-tight group-hover:underline decoration-squido-prime decoration-4 underline-offset-4 line-clamp-2 md:line-clamp-none">
                                    {articles[0].title}
                                </h3>
                                <p className="text-gray-300 max-w-xl text-xs md:text-lg mb-3 md:mb-6 line-clamp-2">
                                    {articles[0].summary}
                                </p>
                                <div className="flex items-center gap-2 text-xs md:text-base text-squido-prime font-bold group-hover:gap-4 transition-all">
                                    Read Full Report <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Articles List - Side by Side on Mobile */}
                    <div className="col-span-2 lg:col-span-5 grid grid-cols-2 lg:flex lg:flex-col gap-3 md:gap-6">
                        {/* Article 2 */}
                        <div className="col-span-1 rounded-2xl md:rounded-3xl p-4 md:p-6 bg-squido-card hover:bg-squido-card/80 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between h-auto md:h-auto">
                            <div>
                                <div className="flex items-center gap-2 mb-2 md:mb-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-squido-bg flex items-center justify-center">
                                        <Scale className="w-3 h-3 md:w-4 md:h-4 text-squido-cyan" />
                                    </div>
                                    <span className="text-[10px] md:text-xs font-bold text-squido-cyan uppercase tracking-wider truncate">{articles[1].category}</span>
                                </div>
                                <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-3 group-hover:text-squido-cyan transition-colors line-clamp-2 leading-tight">
                                    {articles[1].title}
                                </h3>
                                <p className="text-[10px] md:text-sm text-squido-text-dim leading-relaxed line-clamp-2 md:line-clamp-3">
                                    {articles[1].summary}
                                </p>
                            </div>
                            <div className="hidden md:flex items-center gap-2 text-xs font-bold text-squido-text-dim mt-4">
                                <span>{articles[1].readTime}</span>
                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>

                        {/* Article 3 */}
                        <div className="col-span-1 rounded-2xl md:rounded-3xl p-4 md:p-6 bg-squido-card hover:bg-squido-card/80 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between h-auto md:h-auto">
                            <div>
                                <div className="flex items-center gap-2 mb-2 md:mb-4">
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-squido-bg flex items-center justify-center">
                                        <BookOpen className="w-3 h-3 md:w-4 md:h-4 text-squido-orange" />
                                    </div>
                                    <span className="text-[10px] md:text-xs font-bold text-squido-orange uppercase tracking-wider truncate">{articles[2].category}</span>
                                </div>
                                <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-3 group-hover:text-squido-orange transition-colors line-clamp-2 leading-tight">
                                    {articles[2].title}
                                </h3>
                                <p className="text-[10px] md:text-sm text-squido-text-dim leading-relaxed line-clamp-2 md:line-clamp-3">
                                    {articles[2].summary}
                                </p>
                            </div>
                            <div className="hidden md:flex items-center gap-2 text-xs font-bold text-squido-text-dim mt-4">
                                <span>{articles[2].readTime}</span>
                                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subscribe / Newsletter CTA */}

            </div>
        </section>
    )
}
