import React, { useEffect, useRef } from 'react';
import { VideoGenerationSession } from '@/types/videoModels';

interface VideoGenerationFeedProps {
    history: VideoGenerationSession[];
    selectedModel: any;
    onDeleteSession: (id: string) => void;
    heroTitle?: string;
    heroDescription?: string;
}

export default function VideoGenerationFeed({
    history,
    selectedModel,
    onDeleteSession,
    heroTitle = "Create anything now",
    heroDescription = "Squido AI supports the latest video generation models"
}: VideoGenerationFeedProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when history changes
    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [history.length]);

    if (history.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 pb-40 min-h-screen">
                {/* Brand Hero for Empty State */}
                <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
                    {/* Dream Gradient Hero */}
                    <div className="flex flex-col items-center justify-center min-h-[40vh] select-none relative -mt-32">
                        {/* Atmospheric Halo */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-96 h-32 bg-gradient-to-r from-pink-500/20 via-orange-500/10 to-sky-500/20 blur-[60px] animate-pulse rounded-full" />
                        </div>

                        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-center relative group cursor-default z-10 mb-6">
                            {/* Main Text with Flowing Gradient */}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-orange-300 to-sky-400 animate-[textFlow_6s_ease-in-out_infinite] bg-[length:200%_auto]">
                                {heroTitle}
                            </span>

                            {/* Living Cursor Dot */}
                            <span className="inline-block w-1.5 h-1.5 ml-2 mb-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.6)] animate-[cursorBreathe_3s_ease-in-out_infinite]" />
                        </h1>

                        {/* Subtitle */}
                        <p className="text-zinc-500 text-sm md:text-sm font-light tracking-wide max-w-lg md:max-w-2xl mx-auto leading-relaxed mt-4">
                            {heroDescription}
                        </p>

                        {/* Custom Animation Styles */}
                        <style jsx>{`
                            @keyframes textFlow {
                                0% { background-position: 0% 50%; filter: drop-shadow(0 0 10px rgba(244,114,182,0.2)); }
                                50% { background-position: 100% 50%; filter: drop-shadow(0 0 25px rgba(251,146,60,0.4)); }
                                100% { background-position: 0% 50%; filter: drop-shadow(0 0 10px rgba(56,189,248,0.2)); }
                            }
                            @keyframes cursorBreathe {
                                0%, 100% { transform: scale(0.9); opacity: 0.6; }
                                50% { transform: scale(1.1); opacity: 1; }
                            }
                        `}</style>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 w-full max-w-5xl mx-auto px-0 md:px-6 pt-10 pb-40">
            {/* Simple Date Header */}
            <div className="flex items-center gap-4 mb-8 px-4 md:px-0 opacity-50">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Today</span>
                <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-0">
                {history.map((session) => (
                    <div
                        key={session.id}
                        className="group relative bg-zinc-900/50 rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300"
                    >
                        {/* Video Player */}
                        <div className="relative aspect-video bg-black">
                            <video
                                src={session.videoUrl}
                                poster={session.thumbnailUrl}
                                controls
                                className="w-full h-full object-cover"
                            />

                            {/* Duration Badge */}
                            <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-md text-xs font-medium text-white">
                                {session.duration}
                            </div>
                        </div>

                        {/* Metadata */}
                        <div className="p-4 space-y-3">
                            {/* Prompt */}
                            <p className="text-sm text-zinc-300 line-clamp-2">
                                {session.prompt}
                            </p>

                            {/* Model & Settings */}
                            <div className="flex items-center gap-2 text-xs text-zinc-500">
                                <span className="flex items-center gap-1">
                                    <span>{session.model.icon}</span>
                                    <span>{session.model.name}</span>
                                </span>
                                <span>•</span>
                                <span>{session.ratio}</span>
                                <span>•</span>
                                <span>{session.resolution}</span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 pt-2">
                                <button
                                    onClick={() => onDeleteSession(session.id)}
                                    className="px-3 py-1.5 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                                >
                                    Delete
                                </button>
                                <a
                                    href={session.videoUrl}
                                    download
                                    className="px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                >
                                    Download
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Anchor for auto-scroll */}
            <div ref={bottomRef} className="h-4" />
        </div>
    );
}
