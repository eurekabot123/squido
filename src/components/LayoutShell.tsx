'use client';

import React from 'react';
import Link from 'next/link';
import AppSidebar from '@/components/AppSidebar';
import Header from '@/components/Header';
import { LayoutProvider, useLayout } from '@/contexts/LayoutContext';
import { Menu, ChevronLeft, Command } from 'lucide-react';

const LayoutContent = ({ children }: { children: React.ReactNode }) => {
    const { isSidebarOpen, showSidebar, sidebarMode, setSidebarOpen, toggleSidebar } = useLayout();

    const isOverlay = sidebarMode === 'overlay';

    return (
        <div className="flex flex-col min-h-screen">
            {/* Global Top Bar - Full Width */}
            <div className="fixed top-0 left-0 right-0 h-16 z-[100] bg-[#02040A]/95 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4">
                {/* Left: Menu Toggle + Logo */}
                <div className="flex items-center gap-3">
                    {/* Hamburger Menu Toggle */}
                    <button
                        onClick={toggleSidebar}
                        className="hidden lg:block p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors group"
                        title={isSidebarOpen ? "收起导航栏" : "展开导航栏"}
                        aria-label="Toggle Sidebar"
                    >
                        {isSidebarOpen ? (
                            <ChevronLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        ) : (
                            <Menu className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        )}
                    </button>

                    {/* Logo - Clickable to Home */}
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-squido-prime to-squido-cyan flex items-center justify-center">
                            <Command className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-outfit font-bold text-base tracking-tight text-white">Squido AI</span>
                    </Link>
                </div>

                {/* Right: User Info (from Header component) */}
                <div className="flex items-center">
                    <Header />
                </div>
            </div>

            <div className="flex flex-1 pt-16">
                {/* Overlay Mask */}
                {isOverlay && showSidebar && isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity animate-in fade-in mt-16"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Global Left Navigation - Below Top Bar */}
                {showSidebar && (
                    <div
                        className={`hidden lg:block fixed left-0 top-16 bottom-0 z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                            } ${isOverlay ? 'shadow-2xl' : ''}`}
                    >
                        <AppSidebar />
                    </div>
                )}

                {/* Main Content Area */}
                <main
                    className={`flex-1 relative z-10 min-w-0 w-full transition-all duration-300 ${!isOverlay && showSidebar && isSidebarOpen ? 'lg:pl-[240px]' : 'pl-0'
                        }`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
};

export default function LayoutShell({ children }: { children: React.ReactNode }) {
    return (
        <LayoutProvider>
            <LayoutContent>{children}</LayoutContent>
        </LayoutProvider>
    );
}
