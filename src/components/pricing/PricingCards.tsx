'use client'

import { useState } from 'react'
import { Sparkles, Zap, Lock, Layers, Palette, ShieldCheck, HeartHandshake, Film } from 'lucide-react'

interface PricingCardsProps {
    onClose?: () => void;
}

export default function PricingCards({ onClose }: PricingCardsProps) {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')
    const [loadingPlan, setLoadingPlan] = useState("");

    const handleCheckout = async (plan: string): Promise<void> => {
        setLoadingPlan(plan);
        // Redirect to main site for purchase
        window.location.href = "https://squido.ai/pricing";
    };

    return (
        <div className="w-full">
            {/* Billing Cycle Toggle */}
            <div className="flex items-center justify-center pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                <div className="bg-squido-card/80 backdrop-blur-xl border border-squido-border rounded-full p-1.5 grid grid-cols-2 relative shadow-lg shadow-squido-bg/50 min-w-[340px]">
                    <div
                        className={`absolute inset-y-1.5 rounded-full bg-squido-bg shadow-sm border border-squido-border transition-all duration-300 ease-out ${billingCycle === 'monthly' ? 'left-1.5 w-[calc(50%-6px)]' : 'left-[calc(50%+3px)] w-[calc(50%-6px)]'
                            }`}
                    />
                    <button
                        onClick={() => setBillingCycle('monthly')}
                        className={`relative z-10 w-full py-3 rounded-full text-sm font-bold tracking-wide transition-colors duration-300 flex items-center justify-center ${billingCycle === 'monthly'
                            ? 'text-white'
                            : 'text-squido-text-dim hover:text-white'
                            }`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle('yearly')}
                        className={`relative z-10 w-full py-3 rounded-full text-sm font-bold tracking-wide transition-colors duration-300 flex items-center justify-center gap-2 ${billingCycle === 'yearly'
                            ? 'text-white'
                            : 'text-squido-text-dim hover:text-white'
                            }`}
                    >
                        Yearly
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold shadow-sm">
                            Save 33%
                        </span>
                    </button>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-end mb-16 px-4">
                {/* Basic Plan */}
                <div
                    onClick={() => handleCheckout('basic' + (billingCycle === 'yearly' ? '_year' : ''))}
                    className="bg-squido-card/60 backdrop-blur-lg border border-squido-border hover:border-squido-border/80 rounded-3xl p-8 flex flex-col transition-all duration-300 group h-auto cursor-pointer relative"
                >


                    <div className="text-center">
                        <h3 className="text-sm font-bold text-squido-text-dim uppercase tracking-wider mb-4">Basic</h3>

                        <div className="flex items-end justify-center gap-1 mb-6">
                            <span className="text-5xl font-black text-white tracking-tighter leading-none">${billingCycle === 'monthly' ? '29.9' : '19.9'}</span>
                            <span className="text-squido-text-dim font-bold pb-1.5">/mo</span>
                        </div>

                        <div className="bg-squido-bg/50 border border-squido-border rounded-2xl p-4 mb-6">
                            <div className="text-xl font-black text-white mb-1">1,000 Credits</div>
                            <div className="text-xs text-squido-text-dim font-medium">
                                ≈ {billingCycle === 'monthly' ? '100' : '1,200'} Videos
                            </div>
                        </div>
                    </div>

                    <button className="w-full py-4 rounded-xl font-extrabold text-base bg-white text-black hover:bg-gray-100 hover:scale-105 transition-all shadow-lg shadow-white/5">
                        Purchase
                    </button>
                </div>

                {/* Premium Plan (Highlighted - Pink/Orange) */}
                <div
                    onClick={() => handleCheckout('premium' + (billingCycle === 'yearly' ? '_year' : ''))}
                    className="bg-squido-card border border-squido-pink/30 shadow-glow-sm shadow-squido-pink/10 rounded-3xl p-8 flex flex-col scale-105 z-10 relative overflow-hidden group cursor-pointer"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-squido-pink/5 via-transparent to-squido-orange/5 opacity-50 pointer-events-none" />

                    <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-squido-pink/90 to-squido-orange/90 text-white text-[10px] uppercase font-black px-3 py-1 rounded-b-lg shadow-lg tracking-widest">
                        Most Popular
                    </div>

                    <div className="text-center mt-6">
                        <h3 className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-squido-pink to-squido-orange uppercase tracking-wider mb-4 opacity-90">Premium</h3>

                        <div className="flex items-end justify-center gap-1 mb-6">
                            <span className="text-6xl font-black text-white tracking-tighter leading-none shadow-black drop-shadow-md">${billingCycle === 'monthly' ? '49.9' : '34.9'}</span>
                            <span className="text-squido-text-dim font-bold pb-2">/mo</span>
                        </div>

                        <div className="bg-squido-prime/5 border border-squido-pink/20 rounded-2xl p-5 mb-8 relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 bg-squido-card text-[10px] font-bold text-squido-pink uppercase tracking-wide">
                                Best Value
                            </div>
                            <div className="text-2xl font-black text-white mb-1">2,000 Credits</div>
                            <div className="text-xs text-squido-text-dim font-medium">
                                ≈ {billingCycle === 'monthly' ? '200' : '2,400'} Videos
                            </div>
                        </div>
                    </div>

                    <button className="w-full py-5 rounded-xl font-extrabold text-base bg-gradient-to-r from-squido-pink/90 to-squido-orange/90 text-white hover:opacity-90 hover:scale-110 transition-all duration-200 shadow-lg shadow-squido-pink/20">
                        Purchase
                    </button>
                </div>

                {/* Pro Plan */}
                <div
                    onClick={() => handleCheckout('pro' + (billingCycle === 'yearly' ? '_year' : ''))}
                    className="bg-squido-card/60 backdrop-blur-lg border border-squido-border hover:border-squido-border/80 rounded-3xl p-8 flex flex-col transition-all duration-300 group h-auto cursor-pointer relative"
                >


                    <div className="text-center">
                        <h3 className="text-sm font-bold text-squido-text-dim uppercase tracking-wider mb-4">Pro</h3>

                        <div className="flex items-end justify-center gap-1 mb-6">
                            <span className="text-5xl font-black text-white tracking-tighter leading-none">${billingCycle === 'monthly' ? '89.9' : '59.9'}</span>
                            <span className="text-squido-text-dim font-bold pb-1.5">/mo</span>
                        </div>

                        <div className="bg-squido-bg/50 border border-squido-border rounded-2xl p-4 mb-6">
                            <div className="text-xl font-black text-white mb-1">5,000 Credits</div>
                            <div className="text-xs text-squido-text-dim font-medium">
                                ≈ {billingCycle === 'monthly' ? '500' : '6,000'} Videos
                            </div>
                        </div>
                    </div>

                    <button className="w-full py-4 rounded-xl font-extrabold text-base bg-white text-black hover:bg-gray-100 hover:scale-105 transition-all shadow-lg shadow-white/5">
                        Purchase
                    </button>
                </div>
            </div>

            {/* Global Features Grid - Integrated */}
            <div className="pb-8 px-4 relative z-10">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-8">
                        <h2 className="text-sm font-bold text-squido-text-dim uppercase tracking-widest">All Plans Include</h2>
                    </div>

                    <div className="max-w-6xl mx-auto bg-squido-card/40 backdrop-blur-sm rounded-3xl border border-squido-border overflow-hidden">
                        {/* Table Header */}
                        <div className="grid grid-cols-3 p-6 border-b border-squido-border/50 bg-squido-bg/50">
                            <div className="text-sm font-bold text-squido-text-dim uppercase tracking-wider">Feature</div>
                            <div className="text-sm font-bold text-squido-text-dim uppercase tracking-wider ">Free User</div>
                            <div className="text-sm font-bold text-emerald-400 uppercase tracking-wider">Member</div>
                        </div>

                        {/* Comparison Rows */}
                        <div className="divide-y divide-squido-border/30">
                            {/* Row 1: AI Models */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Sparkles className="w-5 h-5 text-squido-pink" />
                                    <span>AI Models</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Limited Selection
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    All Top-Tier Models
                                </div>
                            </div>

                            {/* Row 2: Speed */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Zap className="w-5 h-5 text-squido-orange" />
                                    <span>Generation Speed</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Standard Queue
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    Fast GPU Priority
                                </div>
                            </div>

                            {/* Row 3: Watermark */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Film className="w-5 h-5 text-squido-pink" />
                                    <span>Watermark</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Watermarked Result
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    No Watermark
                                </div>
                            </div>

                            {/* Row 4: Privacy */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Lock className="w-5 h-5 text-squido-purple" />
                                    <span>Private Creation</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Public Gallery
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    100% Private
                                </div>
                            </div>

                            {/* Row 5: Assets */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Palette className="w-5 h-5 text-squido-blue" />
                                    <span>Assets Library</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Basic Only
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    Full Access
                                </div>
                            </div>

                            {/* Row 6: License */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <ShieldCheck className="w-5 h-5 text-squido-cyan" />
                                    <span>Commercial License</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Personal Use
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    Included
                                </div>
                            </div>

                            {/* Row 7: Parallel */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <Layers className="w-5 h-5 text-squido-green" />
                                    <span>Parallel Tasks</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    1 Task at a time
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    Multi-tasking
                                </div>
                            </div>

                            {/* Row 8: Support */}
                            <div className="grid grid-cols-3 p-5 items-center hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3 font-medium text-white">
                                    <HeartHandshake className="w-5 h-5 text-squido-pink" />
                                    <span>Support</span>
                                </div>
                                <div className="text-squido-text-dim text-sm">
                                    Community Only
                                </div>
                                <div className="flex items-center text-white font-bold">
                                    <svg className="w-5 h-5 text-emerald-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                                    Priority Support
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
