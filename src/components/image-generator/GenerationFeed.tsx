import React, { useEffect, useRef } from 'react';
import SessionItem, { GenerationSession } from './SessionItem';
import AIModelOrb from './AIModelOrb';

interface GenerationFeedProps {
    history: GenerationSession[];
    selectedModel: any;
    onRegenerate: (session: GenerationSession) => void;
    onUsePrompt: (prompt: string) => void;
}

export default function GenerationFeed({ history, selectedModel, onRegenerate, onUsePrompt }: GenerationFeedProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when history changes
    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [history.length]);

    // Group history by date (Simplified for V1: Just "Today" for all new sessions)
    // Real implementation would parse session.timestamp

    if (history.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 pb-40 min-h-screen">
                {/* Brand Hero for Empty State */}
                <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
                    {/* Dream Gradient Hero */}
                    <div className="flex flex-col items-center justify-center min-h-[40vh] select-none relative -mt-32">
                        {/* Atmospheric Halo (The "晕染") */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-96 h-32 bg-gradient-to-r from-pink-500/20 via-orange-500/10 to-sky-500/20 blur-[60px] animate-pulse rounded-full" />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-normal tracking-tight text-center relative group cursor-default z-10 mb-6">
                            {/* Main Text with Flowing Gradient */}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-orange-300 to-sky-400 animate-[textFlow_6s_ease-in-out_infinite] bg-[length:200%_auto]">
                                Create anything now
                            </span>

                            {/* Living Cursor Dot (Sky Blue matching the end) */}
                            <span className="inline-block w-1.5 h-1.5 ml-2 mb-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.6)] animate-[cursorBreathe_3s_ease-in-out_infinite]" />
                        </h1>

                        {/* Subtitle */}
                        <p className="text-zinc-500 text-sm md:text-base font-normal tracking-wide max-w-lg mx-auto leading-relaxed mt-4">
                            Squido AI supports the latest mainstream AI models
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

            {/* List */}
            <div className="space-y-12">
                {history.map((session, index) => (
                    <SessionItem
                        key={session.id}
                        session={session}
                        isLast={index === history.length - 1} // Can add padding to last item if needed
                        onRegenerate={() => onRegenerate(session)}
                        onUsePrompt={() => onUsePrompt(session.prompt)}
                    />
                ))}
            </div>

            {/* Anchor for auto-scroll */}
            <div ref={bottomRef} className="h-4" />
        </div>
    );
}
