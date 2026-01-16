'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Copy, Share2, Calendar, Layers, Wand2 } from 'lucide-react'

interface LightboxProps {
    isOpen: boolean
    onClose: () => void
    item: any // Using specific type in implementation
}

export default function Lightbox({ isOpen, onClose, item }: LightboxProps) {
    if (!isOpen || !item) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8">

                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-6xl h-[85vh] bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row"
                    >

                        {/* Close Button (Mobile Absolute) */}
                        <button
                            onClick={onClose}
                            className="lg:hidden absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white z-20"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Left: Media Area (Hero) */}
                        <div className="flex-1 bg-zinc-900/50 flex items-center justify-center relative p-4 group">
                            {item.type === 'video' ? (
                                <div className="relative w-full h-full flex items-center justify-center">
                                    {/* In real implementation, use <video> tag */}
                                    <img
                                        src={item.imageUrl}
                                        alt="Preview"
                                        className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                                    />
                                    <div className="absolute w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1" />
                                    </div>
                                </div>
                            ) : (
                                <img
                                    src={item.imageUrl}
                                    alt="Preview"
                                    className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                                />
                            )}
                        </div>

                        {/* Right: Details Sidebar */}
                        <div className="w-full lg:w-96 bg-zinc-950 border-l border-white/5 flex flex-col h-full">

                            {/* Header */}
                            <div className="p-6 border-b border-white/5 flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        {item.model || 'Sora 2'}
                                        <span className="px-2 py-0.5 rounded text-[10px] bg-squido-prime/20 text-squido-cyan border border-squido-prime/30 uppercase tracking-wider">
                                            Pro
                                        </span>
                                    </h3>
                                    <span className="text-xs text-zinc-500">{item.createdAt}</span>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="hidden lg:block p-2 text-zinc-400 hover:text-white transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">

                                {/* Prompt Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-zinc-400 font-medium uppercase tracking-wider">
                                        <Wand2 className="w-4 h-4 text-squido-prime" />
                                        Prompt
                                    </div>
                                    <div className="p-4 bg-zinc-900/50 rounded-xl border border-white/5 text-gray-300 text-sm leading-relaxed font-light">
                                        {item.prompt}
                                    </div>
                                </div>

                                {/* Specs Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                                            <Layers className="w-3 h-3" /> Aspect Ratio
                                        </div>
                                        <p className="text-sm text-white font-mono">16:9</p>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                                            <Calendar className="w-3 h-3" /> Resolution
                                        </div>
                                        <p className="text-sm text-white font-mono">1080p</p>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <div className="p-6 border-t border-white/5 bg-zinc-900/30 space-y-3">
                                <button className="w-full py-3 bg-gradient-to-r from-squido-prime to-purple-600 hover:opacity-90 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-squido-prime/20">
                                    <Download className="w-4 h-4" />
                                    Download Original
                                </button>
                                <div className="flex gap-3">
                                    <button className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                                        <Copy className="w-4 h-4" />
                                        Copy Prompt
                                    </button>
                                    <button className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                                        <Share2 className="w-4 h-4" />
                                        Share
                                    </button>
                                </div>
                            </div>

                        </div>

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
