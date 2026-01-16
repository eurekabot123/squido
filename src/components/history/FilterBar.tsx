'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, Video, Image as ImageIcon, Heart } from 'lucide-react'

type FilterType = 'all' | 'video' | 'image' | 'favorite'

const TABS = [
    { id: 'all', label: 'All', icon: LayoutGrid },
    { id: 'video', label: 'Videos', icon: Video },
    { id: 'image', label: 'Images', icon: ImageIcon },
    { id: 'favorite', label: 'Favorites', icon: Heart },
] as const

export default function FilterBar() {
    const [activeTab, setActiveTab] = useState<FilterType>('all')

    return (
        <div className="flex p-1.5 bg-zinc-900/80 backdrop-blur-xl border border-white/5 rounded-full shadow-2xl shadow-black/50 overflow-hidden relative">
            {/* Active Tab Background Pill */}
            {/* We use layoutId to animate the background sliding between tabs */}

            {TABS.map((tab) => {
                const isActive = activeTab === tab.id
                const Icon = tab.icon

                return (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as FilterType)}
                        className={`
            relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 z-10 flex items-center gap-2
            ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}
          `}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="activeFilter"
                                className="absolute inset-0 bg-zinc-800 rounded-full border border-white/10 shadow-inner"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                style={{ zIndex: -1 }}
                            />
                        )}

                        <Icon className={`w-4 h-4 ${isActive ? 'text-squido-prime' : ''}`} />
                        <span>{tab.label}</span>
                    </button>
                )
            })}
        </div>
    )
}
