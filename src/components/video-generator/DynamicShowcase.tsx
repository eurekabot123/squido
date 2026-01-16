'use client';

import React from 'react';
import { Copy, Play } from 'lucide-react';

interface ShowcaseItem {
    id: string;
    videoUrl: string;
    thumbnailUrl: string;
    prompt: string;
    duration: string;
}

// Placeholder data - replace with real Sora 2 samples later
const SHOWCASE_ITEMS: ShowcaseItem[] = [
    {
        id: '1',
        videoUrl: 'https://cdn.openai.com/sora/videos/tokyo-walk.mp4', // Example URL logic
        thumbnailUrl: '/materials/showcase/tokyo.jpg',
        prompt: "Reflections in the window of a train traveling through the Tokyo suburbs.",
        duration: "10s"
    },
    {
        id: '2',
        videoUrl: '',
        thumbnailUrl: '/materials/showcase/puppy.jpg',
        prompt: "A litter of golden retriever puppies playing in the snow. Their heads pop out of the snow, covered in snow.",
        duration: "5s"
    },
    {
        id: '3',
        videoUrl: '',
        thumbnailUrl: '/materials/showcase/coral.jpg',
        prompt: "A beautiful homemade video showing the people of Lagos, Nigeria in the year 2056. Shot with a mobile phone camera.",
        duration: "8s"
    },
    {
        id: '4',
        videoUrl: '',
        thumbnailUrl: '/materials/showcase/robot.jpg',
        prompt: "A giant robot walking through a neon-lit futuristic city, cyberpunk style, cinematic lighting.",
        duration: "12s"
    },
    {
        id: '5',
        videoUrl: '',
        thumbnailUrl: '/materials/showcase/cloud.jpg',
        prompt: "Beautiful, fluffy white clouds moving rapidly across a bright blue sky, time-lapse.",
        duration: "5s"
    },
    {
        id: '6',
        videoUrl: '',
        thumbnailUrl: '/materials/showcase/forest.jpg',
        prompt: "A drone shot flying through a lush green forest with sunlight filtering through the trees.",
        duration: "15s"
    }
];

interface DynamicShowcaseProps {
    onCopyPrompt: (prompt: string) => void;
}

export default function DynamicShowcase({ onCopyPrompt }: DynamicShowcaseProps) {
    return (
        <section className="w-full max-w-7xl mx-auto px-4 py-16">
            {/* Section Header */}
            <div className="text-center mb-12 space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                    Made with Sora 2
                </h2>
                <p className="text-zinc-400 max-w-2xl mx-auto">
                    Explore what's possible. Click on any prompt to try it yourself.
                </p>
            </div>

            {/* Masonry-like Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SHOWCASE_ITEMS.map((item, index) => (
                    <div
                        key={item.id}
                        className="group relative bg-zinc-900/40 rounded-2xl overflow-hidden border border-white/5 hover:border-squido-prime/30 transition-all duration-300 hover:shadow-2xl hover:shadow-squido-prime/10"
                    >
                        {/* Video/Thumbnail Area */}
                        <div className="relative aspect-video bg-black overflow-hidden">
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 z-10" />

                            {/* Play Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                    <Play className="w-5 h-5 text-white fill-current ml-1" />
                                </div>
                            </div>

                            {/* Image Placeholder (replace with video/img tag) */}
                            <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-700">
                                {/* Use actual img tag when urls are valid */}
                                <span className="text-4xl">🎬</span>
                            </div>

                            {/* Duration Badge */}
                            <div className="absolute top-3 right-3 px-2 py-1 bg-black/40 backdrop-blur-md rounded-md text-xs font-medium text-white/90 border border-white/10 z-20">
                                {item.duration}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="p-5 space-y-4">
                            {/* Prompt Text */}
                            <div className="relative">
                                <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                                    "{item.prompt}"
                                </p>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={() => {
                                    onCopyPrompt(item.prompt);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-squido-prime hover:text-white border border-white/10 hover:border-transparent transition-all duration-300 group/btn"
                            >
                                <Copy className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                <span className="text-sm font-medium text-zinc-400 group-hover:text-white group-hover/btn:translate-x-1 transition-all">
                                    Copy Prompt to Editor
                                </span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
