'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LatestCreations() {
    return (
        <section className="w-full max-w-7xl mx-auto px-4 py-16 border-t border-white/5">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Latest Community Creations</h2>
                    <p className="text-zinc-500 text-sm mt-1">Real-time feed of public generations</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs text-emerald-500 font-medium">Live</span>
                </div>
            </div>

            {/* 
                Backend Data Placeholder Area 
                TODO: Replace this entire block with infinite scroll grid connected to API
            */}
            <div className="relative min-h-[300px] bg-zinc-900/20 rounded-2xl border border-white/5 border-dashed flex flex-col items-center justify-center p-8 text-center group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />

                {/* Empty State / Loading Simulation */}
                <div className="max-w-md space-y-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                        <Loader2 className="w-6 h-6 text-zinc-600 animate-spin" />
                    </div>
                    <h3 className="text-lg font-medium text-zinc-300">Waiting for new creations...</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                        This section links to the real-time firehose of user generations.
                        <br />
                        <span className="text-zinc-600 text-xs mt-2 block">Backend API endpoint required: /api/v1/feed/public</span>
                    </p>
                </div>

                {/* Skeleton Grid Background (Visual hint for layout) */}
                <div className="absolute inset-0 opacity-[0.03] grid grid-cols-2 md:grid-cols-4 gap-4 p-4 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="bg-white rounded-lg w-full h-full" />
                    ))}
                </div>
            </div>
        </section>
    );
}
