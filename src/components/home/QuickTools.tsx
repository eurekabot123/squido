'use client'

import { ArrowRight, Wand2, Eraser, MoveHorizontal, Maximize2, Layers } from 'lucide-react'

interface Tool {
    id: string
    title: string
    description: string
    icon: any
    color: string
}

const tools: Tool[] = [
    {
        id: 'enhancer',
        title: 'AI Enhancer',
        description: 'Upscale and restore details in low-res images.',
        icon: Wand2,
        color: 'squido-prime'
    },
    {
        id: 'remover',
        title: 'BG Remover', // Shortened title for mobile
        description: 'Instantly remove backgrounds.',
        icon: Eraser,
        color: 'squido-pink'
    },
    {
        id: 'extender',
        title: 'Image Extender',
        description: 'Uncrop images to any aspect ratio.',
        icon: MoveHorizontal,
        color: 'squido-cyan'
    },
    {
        id: 'vectorizer',
        title: 'Vectorizer',
        description: 'Convert raster images to scalable SVG.',
        icon: Layers,
        color: 'squido-purple'
    }
]

export default function QuickTools() {
    return (
        <section className="py-12 md:py-24 bg-squido-black relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                {/* Header - Compact on mobile */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6 md:gap-8">
                    <div className="space-y-2 md:space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            Quick <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-prime to-squido-cyan">Tools</span>
                        </h2>
                        <p className="text-squido-text-dim text-xs md:text-base font-normal">
                            Essential utilities for your daily creative workflow.
                        </p>
                    </div>

                    {/* Right Side: View All - Hidden on mobile or simplified */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto hidden md:flex">
                        <button className="group flex items-center gap-2 text-xs font-bold text-squido-text-dim hover:text-white transition-colors uppercase tracking-wider">
                            View All Tools
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Grid Layout: grid-cols-2 on mobile */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {tools.map((tool) => (
                        <div
                            key={tool.id}
                            className="group relative h-[160px] md:h-[240px] rounded-2xl md:rounded-[2rem] overflow-hidden bg-squido-card hover:shadow-2xl hover:-translate-y-1 cursor-pointer transition-all duration-300"
                        >
                            {/* Background Subtle Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-${tool.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Content */}
                            <div className="absolute inset-0 p-4 md:p-8 flex flex-col justify-between">
                                {/* Icon */}
                                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-${tool.color}/10 flex items-center justify-center text-${tool.color} group-hover:scale-110 transition-transform duration-300`}>
                                    <tool.icon className="w-5 h-5 md:w-6 md:h-6" />
                                </div>

                                {/* Bottom Info */}
                                <div>
                                    <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-2 group-hover:text-squido-prime transition-colors leading-tight">{tool.title}</h3>
                                    <p className="text-[10px] md:text-xs text-squido-text-dim leading-relaxed truncate">
                                        {tool.description}
                                    </p>
                                </div>

                                {/* Hover Arrow (Desktop Absolute, Mobile hidden) */}
                                <div className="hidden md:block absolute top-8 right-8 text-squido-text-dim opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
