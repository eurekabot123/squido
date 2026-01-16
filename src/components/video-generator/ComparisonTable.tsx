import React from 'react';
import { Check, X, Minus, Info } from 'lucide-react';

const COMPARISON_DATA = [
    {
        feature: "Max Duration",
        sora2: "20s (Pro) / 15s (Free)",
        kling: "10-30s",
        veo: "Up to 60s",
        runway: "10-20s"
    },
    {
        feature: "Resolution",
        sora2: "1080p (Pro) / 720p",
        kling: "1080p",
        veo: "1080p",
        runway: "720p-1080p"
    },
    {
        feature: "Physics Realism (1-10)",
        sora2: "9.5 (Excellent)",
        kling: "8.0 (Good)",
        veo: "8.5 (Solid)",
        runway: "7.5 (Basic)"
    },
    {
        feature: "Prompt Adherence",
        sora2: "9.0 (Balanced)",
        kling: "8.5 (Rigid)",
        veo: "9.5 (Precise)",
        runway: "8.0 (Variable)"
    },
    {
        feature: "Audio Sync",
        sora2: true,
        kling: "Partial",
        veo: "No",
        runway: "addon"
    }
];

export default function ComparisonTable() {
    return (
        <section className="w-full max-w-6xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Sora 2 vs. The Competition
                </h2>
                <p className="text-zinc-400 max-w-2xl mx-auto">
                    Compare technical benchmarks including physics simulation, duration, and prompt adherence.
                </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/5 bg-zinc-900/30 backdrop-blur-sm">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                            <th className="p-4 md:p-6 text-sm font-medium text-zinc-400 uppercase tracking-wider w-1/5">Model Spec</th>
                            <th className="p-4 md:p-6 text-lg font-bold text-white bg-squido-prime/10 border-b-2 border-squido-prime w-1/5">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <span>Sora 2</span>
                                        <span className="text-[10px] bg-squido-prime text-white px-2 py-0.5 rounded-full uppercase tracking-wide">Top Pick</span>
                                    </div>
                                    <span className="text-xs text-squido-prime/80 font-normal">OpenAI</span>
                                </div>
                            </th>
                            <th className="p-4 md:p-6 text-base font-semibold text-zinc-300 w-1/5">
                                Kling
                                <span className="block text-xs text-zinc-500 font-normal mt-1">Kuaishou</span>
                            </th>
                            <th className="p-4 md:p-6 text-base font-semibold text-zinc-300 w-1/5">
                                Veo 3.1
                                <span className="block text-xs text-zinc-500 font-normal mt-1">Google</span>
                            </th>
                            <th className="p-4 md:p-6 text-base font-semibold text-zinc-300 w-1/5">
                                Runway Gen-3
                                <span className="block text-xs text-zinc-500 font-normal mt-1">RunwayML</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {COMPARISON_DATA.map((row, index) => (
                            <tr key={index} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 md:p-6 text-zinc-300 font-medium group-hover:text-white transition-colors">
                                    {row.feature}
                                </td>
                                <td className="p-4 md:p-6 text-white bg-squido-prime/5 font-semibold border-x border-squido-prime/10 shadow-[inset_0_0_20px_rgba(37,99,235,0.05)]">
                                    {renderCell(row.sora2)}
                                </td>
                                <td className="p-4 md:p-6 text-zinc-400">
                                    {renderCell(row.kling)}
                                </td>
                                <td className="p-4 md:p-6 text-zinc-400">
                                    {renderCell(row.veo)}
                                </td>
                                <td className="p-4 md:p-6 text-zinc-400">
                                    {renderCell(row.runway)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="mt-4 text-xs text-zinc-600 text-center">
                * Comparison based on public technical documentation and independent benchmarks (2025-2026).
            </p>
        </section>
    );
}

function renderCell(value: string | boolean) {
    if (typeof value === 'boolean') {
        return value ? <Check className="w-5 h-5 text-emerald-400" /> : <X className="w-5 h-5 text-zinc-600" />;
    }
    if (value === 'Partial') return <span className="text-yellow-500 text-sm">Partial</span>;
    if (value === 'No') return <X className="w-5 h-5 text-zinc-600" />;
    if (value === 'addon') return <span className="text-zinc-500 text-xs border border-zinc-700 px-2 py-1 rounded">Add-on req.</span>;

    return <span className="text-sm">{value}</span>;
}
