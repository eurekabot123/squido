'use client'

import { usePathname } from 'next/navigation'
import { usePricingModal } from '@/contexts/PricingModalContext'
import Link from 'next/link'
import {
    Video,
    Image as ImageIcon,
    Music,
    History,
    LayoutGrid,
    Settings,
    PlusCircle,
    Command,
    MessageSquare,
    Home as HomeIcon,
    Sparkles
} from 'lucide-react'

// 定义导航项结构
const NAV_ITEMS = [
    {
        category: 'Main',
        items: [
            { name: 'Home', icon: HomeIcon, href: '/', activePattern: /^\/$/ },
            { name: 'My Creations', icon: History, href: '/my-creations', activePattern: /\/my-creations/ },
        ]
    },
    {
        category: 'Create',
        items: [
            { name: 'Video Gen', icon: Video, href: '/ai-video-generator', activePattern: /\/ai-video-generator/ },
            { name: 'Image Gen', icon: ImageIcon, href: '/ai-image-generator', activePattern: /\/ai-image-generator/ },
        ]
    }
]

export default function AppSidebar() {
    const pathname = usePathname()
    const { openPricingModal } = usePricingModal()

    return (
        <aside className="h-full w-[240px] bg-squido-bg border-r border-squido-border flex flex-col transition-all duration-300">

            {/* Create Now Button */}
            <div className="p-4 pt-6">
                <button className="w-full py-3 bg-gradient-to-r from-squido-prime to-squido-pink rounded-xl text-sm font-bold text-white shadow-lg shadow-squido-prime/25 transition-all duration-300 flex items-center justify-center gap-2 group hover:shadow-squido-prime/40 hover:scale-[1.02] active:scale-[0.98]">
                    <PlusCircle className="w-4 h-4 text-white/90" strokeWidth={2} />
                    <span className="tracking-wide">Create Now</span>
                </button>
            </div>

            {/* 3. Main Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-8">
                {NAV_ITEMS.map((group, idx) => (
                    <div key={idx} className="space-y-2">
                        <h3 className="px-3 text-[11px] font-bold text-squido-text-dim/50 uppercase tracking-widest font-outfit">
                            {group.category}
                        </h3>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const isActive = item.activePattern.test(pathname || '')
                                const Icon = item.icon

                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`
                      group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive
                                                ? 'bg-squido-card text-white shadow-inner border border-white/5'
                                                : 'text-squido-text-dim hover:text-white hover:bg-white/5'
                                            }
                    `}
                                    >
                                        <div className={`
                                            w-6 h-6 rounded flex items-center justify-center transition-colors
                                            ${isActive ? 'bg-squido-prime text-white shadow-glow-sm' : 'bg-transparent text-gray-500 group-hover:text-white'}
                                        `}>
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <span className={isActive ? 'font-semibold tracking-tight' : ''}>{item.name}</span>

                                        {isActive && (
                                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-squido-prime animate-pulse" />
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* 4. Bottom User/Settings Area */}
            <div className="p-3 border-t border-squido-border bg-squido-bg/50">
                <button
                    onClick={openPricingModal}
                    className="w-full bg-gradient-to-r from-squido-prime/20 to-squido-pink/20 border border-squido-prime/30 hover:border-squido-prime/60 rounded-xl p-3 flex items-center gap-3 group transition-all duration-300 relative overflow-hidden focus:outline-none hover:shadow-lg hover:shadow-squido-prime/10"
                >
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none z-0" />

                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-squido-prime to-squido-pink p-0.5 relative z-10 shadow-lg shadow-squido-prime/20 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <div className="w-full h-full rounded-full bg-squido-bg/90 flex items-center justify-center backdrop-blur-sm">
                            <Sparkles className="w-5 h-5 text-squido-prime" fill="currentColor" strokeWidth={0} />
                        </div>
                    </div>

                    <div className="flex flex-col relative z-10 text-left">
                        <span className="text-sm font-bold text-white group-hover:text-squido-prime transition-colors">Upgrade Plan</span>
                        <span className="text-[11px] text-squido-text-dim group-hover:text-squido-text-dim/80">Unlock all features</span>
                    </div>

                    {/* Arrow Icon for affordance */}
                    <div className="absolute right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                        <svg className="w-4 h-4 text-squido-prime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </button>

                <div className="mt-2 text-center">
                    <p className="text-[10px] text-squido-text-dim/40 font-mono">v2.0.0 • Deep Space</p>
                </div>
            </div>

        </aside>
    )
}
