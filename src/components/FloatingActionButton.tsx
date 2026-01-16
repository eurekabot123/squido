'use client';

import { Link } from '@/i18n/routing';
import { Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingActionButton() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    // Optional: Auto-hide on scroll down, show on scroll up (App-like behavior)
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show if near top or scrolling up
            if (currentScrollY < 100 || currentScrollY < lastScrollY) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Hide on scroll down deep in page
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[40] md:hidden"
                >
                    <Link
                        href="/ai-video-generator"
                        className="group flex items-center gap-3 bg-zinc-900/90 backdrop-blur-xl border border-white/10 pl-4 pr-6 py-3.5 rounded-full shadow-2xl shadow-purple-500/20 active:scale-95 transition-all"
                    >
                        {/* Icon Circle */}
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-squido-prime to-squido-pink flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow">
                            <Plus className="w-5 h-5 text-white" strokeWidth={3} />
                        </div>

                        {/* Text */}
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white leading-none">Create Now</span>
                            <span className="text-[10px] text-squido-text-dim font-medium mt-0.5">Start Creating</span>
                        </div>

                        {/* Sparkle Accent */}
                        <Sparkles className="w-4 h-4 text-squido-prime absolute -top-1 -right-1 animate-pulse" />
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
