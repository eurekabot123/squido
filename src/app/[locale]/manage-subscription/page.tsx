'use client';

import { ArrowLeft, CreditCard, Calendar, Zap, Download, ChevronRight, Mail, ChevronLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';
import Footer from '@/components/Footer';

export default function ManageSubscriptionPage() {
    return (
        <div className="min-h-screen bg-squido-bg text-white font-sans selection:bg-squido-prime/30 selection:text-white pb-12">

            {/* Mobile App Header (Sticky) */}
            <div className="md:hidden sticky top-0 z-50 bg-squido-bg/80 backdrop-blur-xl border-b border-white/5 px-4 h-14 flex items-center justify-between">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
                    <ChevronLeft className="w-6 h-6 text-white" />
                </Link>
                <span className="font-bold text-lg">Subscription</span>
                <div className="w-8"></div> {/* Spacer for center alignment */}
            </div>

            <div className="max-w-3xl mx-auto space-y-6 md:space-y-8 px-4 md:px-8 pt-4 md:pt-24">

                {/* Desktop Header */}
                <div className="hidden md:block space-y-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm text-squido-text-dim hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to dashboard
                    </Link>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Subscription & Billing</h1>
                        <p className="text-squido-text-dim">Manage your plan, payment methods, and invoices.</p>
                    </div>
                </div>

                {/* Hero Card (Wallet Pass Style) */}
                <div className="relative overflow-hidden rounded-[24px] md:rounded-3xl bg-squido-card border border-squido-prime/20 p-6 md:p-8 shadow-2xl">
                    <div className="absolute top-0 right-0 p-32 bg-squido-prime/10 blur-[100px] -mr-16 -mt-16 rounded-full mix-blend-screen pointer-events-none"></div>

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="w-full">
                            <div className="flex items-center justify-between md:justify-start gap-3 mb-2">
                                <span className="text-xs font-bold text-squido-prime bg-squido-prime/10 px-2.5 py-1 rounded-full border border-squido-prime/20 uppercase tracking-wider">Active</span>
                                <span className="text-xs text-squido-text-dim flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" /> Renews Feb 12
                                </span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-1 tracking-tight">Squido Studio</h2>
                            <p className="text-white/80 font-medium">$29.00 <span className="text-sm opacity-60">/mo</span></p>
                        </div>
                        <button className="w-full md:w-auto mt-2 md:mt-0 px-6 py-3 bg-white text-black hover:bg-gray-200 active:scale-95 font-bold rounded-xl md:rounded-full transition-all shadow-lg shadow-white/10 flex items-center justify-center gap-2 whitespace-nowrap">
                            <span>Change Plan</span>
                        </button>
                    </div>
                </div>

                {/* Usage Visualizer */}
                <div className="bg-squido-card border border-squido-border rounded-[20px] p-5 md:p-6">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-white flex items-center gap-2 text-sm md:text-base">
                            <Zap className="w-4 h-4 text-yellow-400" /> Monthly Credits
                        </h3>
                        <span className="text-sm font-medium text-white/90">850 / 1000</span>
                    </div>
                    <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-squido-prime to-squido-pink w-[85%] rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                    </div>
                    <p className="text-[10px] md:text-xs text-squido-text-dim mt-2 text-right">Resets in 12 days</p>
                </div>

                {/* App-Like List Group (Billing Info) */}
                <div className="space-y-2">
                    <h3 className="text-sm font-bold text-squido-text-dim px-2 uppercase tracking-wider">Billing Settings</h3>
                    <div className="bg-squido-card border border-squido-border rounded-[20px] overflow-hidden divide-y divide-white/5">

                        {/* List Item: Payment Method */}
                        <div className="p-4 flex items-center justify-between active:bg-white/5 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-white/5 rounded-xl text-white group-hover:bg-white/10 transition-colors">
                                    <CreditCard className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-white">Mastercard **** 4242</p>
                                    <p className="text-xs text-squido-text-dim">Expires 12/28</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-squido-text-dim" />
                        </div>

                        {/* List Item: Billing Email */}
                        <div className="p-4 flex items-center justify-between active:bg-white/5 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-white/5 rounded-xl text-white group-hover:bg-white/10 transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-white truncate max-w-[180px]">wenbo@squido.ai</p>
                                    <p className="text-xs text-squido-text-dim">Billing Email</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-squido-text-dim" />
                        </div>
                    </div>
                </div>

                {/* App-Like List Group (Invoices) */}
                <div className="space-y-2">
                    <h3 className="text-sm font-bold text-squido-text-dim px-2 uppercase tracking-wider">Invoice History</h3>
                    <div className="bg-squido-card border border-squido-border rounded-[20px] overflow-hidden divide-y divide-white/5">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-4 flex items-center justify-between active:bg-white/5 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-white">Squido Studio</span>
                                        <span className="text-xs text-squido-text-dim">Jan 12, 2026</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-white">$29.00</span>
                                    <button className="p-1.5 hover:bg-white/10 rounded-lg text-squido-text-dim hover:text-white transition-colors">
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="flex justify-center pt-4 md:justify-start">
                    <button className="text-sm font-bold text-red-500/80 hover:text-red-400 py-3 px-6 rounded-xl hover:bg-red-500/10 transition-colors flex items-center gap-2 w-full md:w-auto justify-center">
                        Cancel Subscription
                    </button>
                </div>

            </div>
            <Footer />
        </div>
    );
}
