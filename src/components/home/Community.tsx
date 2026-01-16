'use client'

import { useState } from 'react'
import { ArrowRight, Heart, Eye, Play, ImageIcon, Video, User } from 'lucide-react'

interface Creation {
    id: string
    title: string
    author: string
    type: 'video' | 'image'
    image: string // Placeholder gradient or URL
    likes: string
    views: string
    avatarColor: string
}

const creations: Creation[] = [
    {
        id: '1',
        title: 'Cyberpunk Chase',
        author: 'NeonRider',
        type: 'video',
        image: 'bg-gradient-to-br from-purple-900 via-blue-900 to-black',
        likes: '2.4k',
        views: '12k',
        avatarColor: 'bg-squido-cyan'
    },
    {
        id: '2',
        title: 'Floating Islands',
        author: 'SkyDreamer',
        type: 'image',
        image: 'bg-gradient-to-br from-sky-400 to-blue-600',
        likes: '1.8k',
        views: '8.5k',
        avatarColor: 'bg-squido-orange'
    },
    {
        id: '3',
        title: 'Abstract Fluid',
        author: 'MotionMaster',
        type: 'video',
        image: 'bg-gradient-to-br from-pink-500 to-rose-600',
        likes: '3.1k',
        views: '15k',
        avatarColor: 'bg-squido-pink'
    },
    {
        id: '4',
        title: 'Mech Warrior',
        author: 'RoboArt',
        type: 'image',
        image: 'bg-gradient-to-br from-gray-800 to-gray-900',
        likes: '950',
        views: '5.2k',
        avatarColor: 'bg-white'
    },
    {
        id: '5',
        title: 'Forest Spirit',
        author: 'NatureLover',
        type: 'image',
        image: 'bg-gradient-to-br from-green-500 to-emerald-700',
        likes: '1.2k',
        views: '6k',
        avatarColor: 'bg-emerald-400'
    }
]

type Tab = 'trending' | 'videos' | 'images'

export default function Community() {
    const [activeTab, setActiveTab] = useState<Tab>('trending')

    const filteredCreations = creations.filter(item => {
        if (activeTab === 'trending') return true
        if (activeTab === 'videos') return item.type === 'video'
        if (activeTab === 'images') return item.type === 'image'
        return true
    }).slice(0, 8) // Modified limit to show more items in grid

    return (
        <section className="py-12 md:py-24 bg-squido-bg relative overflow-hidden">
            {/* Background Decorative */}
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-squido-cyan/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header - Left/Right Distributed */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6 md:gap-8">
                    <div className="space-y-2 md:space-y-4 max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-cyan to-squido-prime">Showcase</span>
                        </h2>
                        <p className="text-squido-text-dim text-xs md:text-base font-normal">
                            Made by creators like you. Explore thousands of generations.
                        </p>
                    </div>

                    {/* Right Side: Tab Controls & Link */}
                    <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto">
                        <button className="hidden md:flex group items-center gap-2 text-xs font-bold text-squido-text-dim hover:text-white transition-colors uppercase tracking-wider">
                            Explore Gallery
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <div className="inline-flex items-center p-1 bg-squido-card rounded-full backdrop-blur-md overflow-x-auto max-w-full">
                            <button
                                onClick={() => setActiveTab('trending')}
                                className={`px-4 md:px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'trending' ? 'bg-squido-cyan text-black' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                Trending
                            </button>
                            <button
                                onClick={() => setActiveTab('videos')}
                                className={`flex items-center gap-1.5 px-4 md:px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'videos' ? 'bg-squido-cyan text-black' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                <Video className="w-3 h-3" /> Videos
                            </button>
                            <button
                                onClick={() => setActiveTab('images')}
                                className={`flex items-center gap-1.5 px-4 md:px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 whitespace-nowrap ${activeTab === 'images' ? 'bg-squido-cyan text-black' : 'text-squido-text-dim hover:text-white'}`}
                            >
                                <ImageIcon className="w-3 h-3" /> Images
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid Layout: 2 Cols Mobile */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {filteredCreations.map((item) => (
                        <div
                            key={item.id}
                            className="group relative aspect-[4/5] rounded-2xl md:rounded-[2rem] overflow-hidden bg-squido-card cursor-pointer hover:-translate-y-1 transition-transform duration-300 shadow-lg transform-gpu [backface-visibility:hidden] [mask-image:radial-gradient(white,black)]"
                        >
                            {/* Image/Gradient Placeholder */}
                            <div className={`absolute inset-0 ${item.image} opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                            {/* Top Badge (Video/Image) */}
                            <div className="absolute top-2 right-2 md:top-4 md:right-4">
                                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center">
                                    {item.type === 'video' ? <Play className="w-2.5 h-2.5 md:w-3 md:h-3 text-white fill-white" /> : <ImageIcon className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" />}
                                </div>
                            </div>

                            {/* Floating Action (Desktop Hover) */}
                            <div className="hidden md:flex absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button className="px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white hover:bg-white hover:text-black transition-colors">
                                    View Details
                                </button>
                            </div>

                            {/* Bottom Info */}
                            <div className="absolute bottom-0 left-0 w-full p-3 md:p-5">
                                <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-3">
                                    <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full ${item.avatarColor}`} />
                                    <span className="text-[10px] md:text-xs font-bold text-gray-200 truncate max-w-[80px]">@{item.author}</span>
                                </div>

                                <h3 className="text-xs md:text-lg font-bold text-white mb-2 md:mb-3 line-clamp-1">{item.title}</h3>

                                <div className="flex items-center justify-between text-[9px] md:text-[10px] font-medium text-gray-400 pt-2 md:pt-3">
                                    <div className="flex items-center gap-1">
                                        <Heart className="w-2.5 h-2.5 md:w-3 md:h-3" /> {item.likes}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Eye className="w-2.5 h-2.5 md:w-3 md:h-3" /> {item.views}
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
