'use client'

import { useState } from 'react'
import { ArrowRight, Zap, Video, Image as ImageIcon, Sparkles, Grid } from 'lucide-react'

// Define the Model type
interface Model {
    id: string
    name: string
    provider: string
    version: string
    type: 'video' | 'image'
    description: string
    tags: string[]
    color: string // Tailwind color class for glow/accents
    bgGradient: string
    isNew?: boolean
}

const models: Model[] = [
    {
        id: 'sora-2',
        name: 'Sora 2',
        provider: 'OpenAI',
        version: '2.0',
        type: 'video',
        description: 'Next-gen world simulation. Unmatched photorealism and physics.',
        tags: ['Realism', 'Physics 2.0'],
        color: 'squido-prime',
        bgGradient: 'from-squido-prime/20 to-squido-purple/20',
        isNew: true
    },
    {
        id: 'nano-banana',
        name: 'Nano Banana',
        provider: 'Banana AI',
        version: 'v1',
        type: 'image',
        description: 'Infinite creativity with zero artifacts. The new artistic standard.',
        tags: ['Artistic', 'Vibrant'],
        color: 'squido-cyan',
        bgGradient: 'from-squido-cyan/20 to-emerald-500/20',
        isNew: true
    },
    {
        id: 'veo-3',
        name: 'Veo 3.1',
        provider: 'DeepMind',
        version: 'v3.1',
        type: 'video',
        description: 'High-fidelity cinematic video generation at 4K resolution.',
        tags: ['Cinema', '4K'],
        color: 'squido-pink',
        bgGradient: 'from-squido-pink/20 to-squido-orange/20',
        isNew: true
    },
    {
        id: 'flux',
        name: 'Flux Pro',
        provider: 'Black Forest',
        version: '1.0',
        type: 'image',
        description: 'State-of-the-art open weights model with incredible adherence.',
        tags: ['Text Text', 'Adherence'],
        color: 'squido-orange',
        bgGradient: 'from-squido-orange/20 to-red-500/20',
        isNew: true
    },
    {
        id: 'kling',
        name: 'Kling AI',
        provider: 'Kuaishou',
        version: '1.5',
        type: 'video',
        description: 'Next-gen model capable of generating 2-minute long videos.',
        tags: ['Long Duration', '1080p'],
        color: 'squido-purple',
        bgGradient: 'from-squido-purple/20 to-squido-prime/20'
    },
    {
        id: 'luma',
        name: 'Dream Machine',
        provider: 'Luma AI',
        version: '1.0',
        type: 'video',
        description: 'Fast, high-quality video generation built on transformer architecture.',
        tags: ['Fast', 'Consistency'],
        color: 'emerald-500',
        bgGradient: 'from-emerald-500/20 to-squido-cyan/20'
    }
]

type Tab = 'latest' | 'video' | 'image'

export default function ModelHub() {
    const [activeTab, setActiveTab] = useState<Tab>('latest')

    // Filter logic
    const filteredModels = models.filter(model => {
        if (activeTab === 'latest') return model.isNew
        return model.type === activeTab
    }).slice(0, 8)

    return (
        <section className="py-12 md:py-24 bg-squido-bg relative overflow-hidden">
            {/* Background Decorative */}
            <div className="absolute top-0 center w-full h-[500px] bg-gradient-to-b from-squido-prime/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header & Tabs */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6 md:gap-8">
                    <div className="space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            The Model <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-prime to-squido-cyan">Hub</span>
                        </h2>
                        {/* Hidden description on mobile to save space? Or Keep short */}
                        <p className="text-squido-text-dim text-xs md:text-base font-normal">
                            Access the most powerful AI models.
                        </p>
                    </div>

                    {/* Right Side: Tab (Show on mobile too if grid is vertical?) 
                        User wanted density. Maybe show tabs to filter? 
                        Let's show tabs again since grid allows filtering easily.
                    */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto">
                        <button className="group flex items-center gap-2 text-xs font-bold text-squido-text-dim hover:text-white transition-colors uppercase tracking-wider hidden md:flex">
                            View All Models
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="inline-flex items-center p-1 bg-squido-card rounded-full backdrop-blur-md overflow-x-auto max-w-full">
                            <button
                                onClick={() => setActiveTab('latest')}
                                className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'latest' ? 'bg-squido-prime text-white shadow-glow' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                Latest
                            </button>
                            <button
                                onClick={() => setActiveTab('video')}
                                className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'video' ? 'bg-squido-prime text-white shadow-glow' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                Video
                            </button>
                            <button
                                onClick={() => setActiveTab('image')}
                                className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'image' ? 'bg-squido-prime text-white shadow-glow' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                Image
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid Layout: Vertical Grid-Cols-2 on Mobile */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {filteredModels.map((model) => (
                        <div
                            key={model.id}
                            className={`group relative h-[280px] rounded-3xl overflow-hidden bg-squido-card hover:bg-gradient-to-br ${model.bgGradient} transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer`}
                        >
                            {/* Background Decorative */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${model.bgGradient} opacity-30 group-hover:opacity-50 transition-opacity duration-500`} />
                            <div className="absolute inset-0 bg-squido-bg/10 backdrop-blur-[0px]" />

                            {/* Content */}
                            <div className="absolute inset-0 p-3 md:p-6 flex flex-col justify-between">
                                {/* Top: Provider Tag */}
                                <div className="flex justify-between items-start">
                                    <span className={`inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-wider bg-black/40 text-white backdrop-blur-md`}>
                                        {model.provider}
                                    </span>
                                    {model.isNew && (
                                        <span className="text-[9px] md:text-[10px] font-bold text-squido-prime bg-squido-prime/10 px-1.5 py-0.5 rounded animate-pulse">NEW</span>
                                    )}
                                </div>

                                {/* Bottom Info */}
                                <div>
                                    <h3 className="text-sm md:text-2xl font-black text-white mb-1 md:mb-2 leading-tight">{model.name}</h3>
                                    {/* Description Hidden on Mobile */}
                                    <p className="hidden md:block text-xs text-squido-text-dim line-clamp-2 mb-4 leading-relaxed">
                                        {model.description}
                                    </p>

                                    {/* Tags & Action - Simplified on Mobile */}
                                    <div className="flex items-center justify-between pt-2 md:pt-4 md:border-t md:border-white/5">
                                        <div className="flex gap-1 overflow-hidden">
                                            {model.tags.slice(0, 1).map(tag => (
                                                <span key={tag} className="text-[8px] md:text-[9px] font-medium text-squido-text-dim bg-white/5 px-1.5 py-0.5 rounded truncate">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-squido-prime group-hover:text-white transition-colors flex-shrink-0 ml-1">
                                            <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
