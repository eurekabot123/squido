'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Copy, Trash2, Play, Maximize2, Sparkles, MoreHorizontal } from 'lucide-react'
import Image from 'next/image'

interface MediaCardProps {
    item: {
        id: string | number
        imageUrl?: string
        prompt?: string
        type?: 'video' | 'image'
        createdAt?: string
        model?: string // e.g., "Sora 2"
    }
    onClick?: () => void
}

export default function MediaCard({ item, onClick }: MediaCardProps) {
    const [isHovered, setIsHovered] = useState(false)

    // Mock image for placeholder (Use a real placeholder service or local asset if available)
    // Since we are in "placeholder mode", we'll use a nice gradient or a generic image if imageUrl is missing.
    const displayImage = item.imageUrl || `https://placehold.co/600x400/18181b/purple?text=${item.type === 'video' ? 'Video' : 'Image'}`

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative break-inside-avoid rounded-xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-squido-prime/30 transition-all duration-500 shadow-lg hover:shadow-squido-prime/10 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
        >
            {/* 
        1. Media Layer 
        Use aspect-ratio based on content if possible, but for Masonry, we let the image height dictate.
      */}
            <div className="relative w-full">
                {item.type === 'video' ? (
                    <div className="relative w-full h-full bg-zinc-900">
                        {/* Video Placeholder / Thumbnail */}
                        <img
                            src={displayImage}
                            alt="Video thumbnail"
                            className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            loading="lazy"
                        />
                        {/* Play Icon Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300">
                                <Play className="w-5 h-5 text-white ml-1" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <img
                        src={displayImage}
                        alt={item.prompt || 'Generated Image'}
                        className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                        loading="lazy"
                    />
                )}

                {/* Helper Gradient for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* 
        2. Hover Overlay Interface (The "Deep Space" Control Panel) 
      */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">

                {/* Top Right Actions (Quick Access) */}
                <div className="absolute top-3 right-3 flex gap-2 translate-y-[-10px] group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    <button className="p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-squido-prime hover:border-squido-prime transition-colors" title="Full View">
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                {/* Bottom Metadata & Actions */}
                <div className="space-y-3 translate-y-[10px] group-hover:translate-y-0 transition-transform duration-300 delay-100">

                    {/* Prompt Snippet */}
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded-md bg-squido-prime/20 border border-squido-prime/30 text-[10px] text-squido-cyan font-medium uppercase tracking-wider">
                                {item.model || 'Sora 2'}
                            </span>
                            <span className="text-[10px] text-zinc-400">{item.createdAt || 'Just now'}</span>
                        </div>
                        <p className="text-sm text-gray-200 line-clamp-2 leading-snug font-light">
                            {item.prompt || 'No prompt provided...'}
                        </p>
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center gap-2 pt-2 border-t border-white/10" onClick={(e) => e.stopPropagation()}>
                        <button className="flex-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors flex items-center justify-center gap-2">
                            <Download className="w-3.5 h-3.5" />
                            Download
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors" title="Copy Prompt">
                            <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors" title="Delete">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>

                </div>
            </div>
        </motion.div>
    )
}
