'use client'

import { ArrowRight, ArrowUpRight, Sparkles, Play } from 'lucide-react'

interface Playbook {
    id: string
    title: string
    category: string
    image: string
    color: string
    size: 'large' | 'medium' | 'small'
    prompt: string
}

const playbooks: Playbook[] = [
    {
        id: 'cyberpunk',
        title: 'Neon Cityscapes',
        category: 'Environment',
        image: 'bg-gradient-to-br from-blue-900 to-purple-900', // Placeholder
        color: 'squido-cyan',
        size: 'large',
        prompt: 'Futuristic cyberpunk city street at night, neon lights reflecting on wet pavement, towering skyscrapers, holographic ads, cinematic lighting --ar 16:9'
    },
    {
        id: 'claymation',
        title: 'Stop-Motion Clay',
        category: 'Style Transfer',
        image: 'bg-gradient-to-br from-orange-300 to-red-400', // Placeholder
        color: 'squido-orange',
        size: 'medium',
        prompt: 'Cute claymation style character, plasticine texture, stop motion animation look, studio lighting, depth of field'
    },
    {
        id: 'product',
        title: 'Lux Commercial',
        category: 'Marketing',
        image: 'bg-gradient-to-br from-gray-800 to-black', // Placeholder
        color: 'squido-prime',
        size: 'medium',
        prompt: 'Professional product photography of a perfume bottle, splashing water, high speed photography, elegant lighting, 8k resolution'
    },
    {
        id: 'anime',
        title: 'Ghibli Vibes',
        category: 'Animation',
        image: 'bg-gradient-to-br from-green-400 to-blue-400', // Placeholder
        color: 'squido-pink',
        size: 'medium',
        prompt: 'Studio Ghibli style landscape, lush green rolling hills, fluffy cumulus clouds, summer vibe, hand painted texture'
    },
    {
        id: 'arch',
        title: 'Modern Archviz',
        category: 'Architecture',
        image: 'bg-gradient-to-br from-stone-200 to-stone-400', // Placeholder
        color: 'squido-purple',
        size: 'large',
        prompt: 'Modern minimalist villa exterior, concrete and glass facade, golden hour lighting, surrounded by nature, photorealistic architectural visualization'
    },
    {
        id: 'kling-movie', // New Item
        title: 'Action Movie',
        category: 'Video',
        image: 'bg-gradient-to-br from-red-900 to-black',
        color: 'red-500',
        size: 'medium',
        prompt: 'Action movie scene, high speed car chase, explosion in background, cinematic color grading, motion blur'
    },
    {
        id: 'character', // New Item
        title: 'Fantasy Portrait',
        category: 'Character',
        image: 'bg-gradient-to-br from-indigo-500 to-purple-500',
        color: 'indigo-400',
        size: 'medium',
        prompt: 'Fantasy elf warrior portrait, intricate armor design, magical glowing forest background, soft lighting, 8k detail'
    }
]

export default function CreativePlaybooks() {
    return (
        <section className="py-24 px-4 bg-squido-bg relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-squido-prime/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div className="space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">
                            Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-orange via-squido-pink to-squido-purple">Playbooks</span>
                        </h2>
                        <p className="text-squido-text-dim text-xs md:text-base font-normal">
                            Don't start from scratch. Discover trending styles used by pros.
                        </p>
                    </div>

                    {/* Right Side: View All */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto hidden md:flex">
                        <button className="group flex items-center gap-2 text-xs font-bold text-squido-text-dim hover:text-white transition-colors uppercase tracking-wider">
                            View All Playbooks
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Masonry-style Grid - Denser (2 Cols Mobile, 4 Cols Desktop) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[240px]">
                    {/* Card 1 - Featured (Spans 2 cols on Mobile & Desktop, 2 rows) */}
                    <div className="col-span-2 md:col-span-2 md:row-span-2 group relative rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card cursor-pointer">
                        <div className={`absolute inset-0 ${playbooks[0].image} opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        <div className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5" />
                        </div>

                        <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full">
                            <span className={`inline-block px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[9px] md:text-[10px] font-bold bg-${playbooks[0].color}/20 text-${playbooks[0].color} mb-2 md:mb-3`}>
                                {playbooks[0].category}
                            </span>
                            <h3 className="text-xl md:text-4xl font-black text-white mb-2 leading-tight">{playbooks[0].title}</h3>

                            <div className="h-auto md:h-0 md:overflow-hidden md:group-hover:h-auto transition-all duration-300">
                                <div className="pt-2 md:pt-4">
                                    <p className="text-[10px] md:text-xs font-mono text-gray-300 line-clamp-1 md:line-clamp-2 opacity-80 mb-2 md:mb-4">
                                        "{playbooks[0].prompt}"
                                    </p>
                                    <button className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-white hover:text-squido-cyan transition-colors">
                                        <Play className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" /> Use This Workflow
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 - Vertical (1 col, 2 rows on Desktop, 1 row Mobile) */}
                    <div className="col-span-1 md:col-span-1 md:row-span-2 group relative rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card cursor-pointer">
                        <div className={`absolute inset-0 ${playbooks[4].image} opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        <div className="absolute top-3 right-3 md:top-4 md:right-4 w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                            <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4" />
                        </div>

                        <div className="absolute bottom-0 left-0 p-3 md:p-5 w-full">
                            <span className={`inline-block px-1.5 py-0.5 md:px-2 md:py-0.5 rounded-full text-[8px] md:text-[9px] font-bold bg-${playbooks[4].color}/20 text-${playbooks[4].color} mb-1 md:mb-2`}>
                                {playbooks[4].category}
                            </span>
                            <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-2 leading-tight">{playbooks[4].title}</h3>
                            <div className="block translate-y-0 opacity-100 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                                <p className="text-[9px] font-mono text-gray-300 line-clamp-1 md:line-clamp-3 opacity-80">
                                    "{playbooks[4].prompt}"
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Regular Cards (1 col, 1 row) */}
                    {[playbooks[1], playbooks[2], playbooks[3], playbooks[5], playbooks[6]].map((item, i) => (
                        <div key={item.id} className="col-span-1 group relative rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card cursor-pointer hover:shadow-2xl transition-all">
                            <div className={`absolute inset-0 ${item.image} opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105`} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

                            <div className="hidden md:block absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                                    <ArrowUpRight className="w-3 h-3 text-white" />
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 p-3 md:p-5">
                                <h3 className="text-sm md:text-lg font-bold text-white mb-0.5 leading-tight">{item.title}</h3>
                                <span className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-wide">{item.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
