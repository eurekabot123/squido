'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface LayoutContextType {
    isSidebarOpen: boolean;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    setShowSidebar: (show: boolean) => void;
    showSidebar: boolean;
    sidebarMode: 'push' | 'overlay';
    setSidebarMode: (mode: 'push' | 'overlay') => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
    // Default to open ONLY on home page
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname;
            // Matches "/" or "/en", "/zh", etc. (root or root+locale)
            // Excludes "/en/ai-video-generator" etc.
            const isHomePage = path === '/' || (path.split('/').length === 2 && !path.includes('.'));
            return isHomePage;
        }
        return false;
    });
    const [showSidebar, setShowSidebar] = useState(true);
    const [sidebarMode, setSidebarMode] = useState<'push' | 'overlay'>('push');
    const pathname = usePathname();

    // Reset or adjust sidebar state on route change
    // Pages control their own state via useEffect

    const toggleSidebar = React.useCallback(() => setIsSidebarOpen(prev => !prev), []);
    const setSidebarOpenState = React.useCallback((open: boolean) => setIsSidebarOpen(open), []);
    const setShowSidebarState = React.useCallback((show: boolean) => setShowSidebar(show), []);
    const setSidebarModeState = React.useCallback((mode: 'push' | 'overlay') => setSidebarMode(mode), []);

    const value = React.useMemo(() => ({
        isSidebarOpen,
        toggleSidebar,
        setSidebarOpen: setSidebarOpenState,
        showSidebar,
        setShowSidebar: setShowSidebarState,
        sidebarMode,
        setSidebarMode: setSidebarModeState
    }), [isSidebarOpen, showSidebar, sidebarMode, toggleSidebar, setSidebarOpenState, setShowSidebarState, setSidebarModeState]);

    return (
        <LayoutContext.Provider value={value}>
            {children}
        </LayoutContext.Provider>
    );
}

export function useLayout() {
    const context = useContext(LayoutContext);
    if (context === undefined) {
        throw new Error('useLayout must be used within a LayoutProvider');
    }
    return context;
}
