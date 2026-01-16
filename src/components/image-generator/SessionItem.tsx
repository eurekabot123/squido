import React from 'react';
import { RefreshCw, Edit2, Share2, MoreHorizontal, Download, Copy } from 'lucide-react';

export interface GenerationSession {
    id: string;
    prompt: string;
    timestamp: Date;
    model: {
        id: string;
        name: string;
        icon: string;
    };
    ratio: string;
    resolution: string;
    images: string[];
}

interface SessionItemProps {
    session: GenerationSession;
    isLast: boolean;
    onRegenerate: () => void;
    onUsePrompt: () => void;
}

export default function SessionItem({ session, isLast, onRegenerate, onUsePrompt }: SessionItemProps) {
    return (
        <div className={`space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 ${isLast ? 'pb-32' : ''}`}>
            {/* Header: User Prompt & Meta */}
            <div className="flex items-start gap-4 mx-4 md:mx-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    YOU
                </div>
                <div className="flex-1 space-y-2">
                    <div className="bg-[#0F0F18] border border-white/5 rounded-2xl rounded-tl-sm p-4 inline-block max-w-[90%] md:max-w-3xl">
                        <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">{session.prompt}</p>
                    </div>
                    {/* Meta Pills */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 pl-1">
                        <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                            {session.model.icon} {session.model.name}
                        </span>
                        <span className="bg-white/5 px-2 py-0.5 rounded-full border border-white/5">{session.ratio}</span>
                        <span className="bg-white/5 px-2 py-0.5 rounded-full border border-white/5">{session.resolution}</span>
                        <span>• {session.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </div>
            </div>

            {/* AI Response: Image Grid */}
            <div className="flex items-start gap-4 mx-4 md:mx-0">
                <div className="w-8 h-8 rounded-full bg-squido-prime flex items-center justify-center text-black flex-shrink-0">
                    <div className="w-4 h-4">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4L14.5 9.5L20 12L14.5 14.5L12 20L9.5 14.5L4 12L9.5 9.5L12 4Z" fill="currentColor" /></svg>
                    </div>
                </div>

                <div className="flex-1 max-w-[90%] md:max-w-3xl space-y-3">
                    {/* The Grid */}
                    <div className={`grid gap-2 ${session.images.length === 1 ? 'grid-cols-1 max-w-md' : 'grid-cols-2'}`}>
                        {session.images.map((img, idx) => (
                            <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
                                <img src={img} alt={`Generated ${idx}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                                    <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors" title="Download">
                                        <Download className="w-5 h-5" />
                                    </button>
                                    <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors" title="Share">
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onRegenerate}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Regenerate
                        </button>
                        <button
                            onClick={onUsePrompt}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                            <Edit2 className="w-3.5 h-3.5" />
                            Edit Prompt
                        </button>
                        <div className="flex-1" />
                        <button className="p-1.5 text-gray-500 hover:text-white transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
