'use client';

import { Link } from '@/i18n/routing';
import { Video, Image as ImageIcon, Brain, ArrowRight } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

function VideoGenCard() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLAnchorElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    // Initial Auto-Play Logic (Mobile Only) & Scroll Management
    useEffect(() => {
        const videoElement = videoRef.current;
        const containerElement = containerRef.current;
        if (!videoElement || !containerElement) return;

        // Check if device is mobile (cursor: pointer is a rough proxy, or width)
        const isMobile = window.matchMedia('(max-width: 768px)').matches;

        // If Desktop, we rely on Hover only.
        if (!isMobile) return;

        // Mobile Logic: Intersection Observer
        let playTimeout: NodeJS.Timeout;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Enter Viewport: Wait 1.5s for "Silky" entrance then play
                        playTimeout = setTimeout(() => {
                            setIsPlaying(true);
                            videoElement.play().catch(() => { /* Auto-play prevented */ });
                        }, 1500);
                    } else {
                        // Exit Viewport: Immediate Pause
                        clearTimeout(playTimeout);
                        setIsPlaying(false);
                        videoElement.pause();
                        videoElement.currentTime = 0; // Reset for next entrance
                    }
                });
            },
            { threshold: 0.6 } // 60% Visible triggers logic
        );

        observer.observe(containerElement);

        return () => {
            observer.disconnect();
            clearTimeout(playTimeout);
        };
    }, []);

    // Desktop Hover Logic
    const handleMouseEnter = () => {
        if (window.matchMedia('(min-width: 769px)').matches) {
            setIsHovered(true);
            setIsPlaying(true);
            videoRef.current?.play().catch(() => { });
        }
    };

    const handleMouseLeave = () => {
        if (window.matchMedia('(min-width: 769px)').matches) {
            setIsHovered(false);
            setIsPlaying(false);
            if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        }
    };

    return (
        <Link
            href="/ai-video-generator"
            ref={containerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="col-span-2 md:col-span-7 md:row-span-2 group relative h-[160px] md:h-full rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card transition-all hover:shadow-glow-sm flex flex-col justify-between"
        >
            {/* Layer 0: Static Poster (High Quality WebP) - Always Visible initially */}
            <div
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
                style={{ backgroundImage: 'url("/materials/homepage/video-gen.webp")' }}
            />

            {/* Layer 1: Video (Lazy Loaded, Muted, Loop) - Fades in on play */}
            <video
                ref={videoRef}
                src="/materials/homepage/video-gen.mp4"
                muted
                loop
                playsInline
                preload="none"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
            />

            {/* Layer 2: Gradient Overlay (Enhance Text Readability) - Stronger top mask */}
            <div className={`absolute inset-0 bg-gradient-to-b from-black/90 via-black/20 to-transparent transition-opacity duration-700 z-10 ${isPlaying ? 'opacity-80' : 'opacity-90'}`}></div>

            {/* Content */}
            <div className="relative z-20 p-4 md:p-8 flex flex-col h-full justify-between">
                <div className="flex flex-col md:block">
                    <h3 className="text-lg md:text-5xl font-black text-white md:mb-4 tracking-tight leading-tight drop-shadow-xl">Video Gen</h3>
                    <p className="hidden md:block text-lg text-white/90 max-w-sm font-medium leading-relaxed drop-shadow-lg">Create cinematic videos from text. Full control over motion and camera</p>
                </div>

                {/* Mobile Only: CTA Button (Micro) */}
                <div className="md:hidden self-end inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-sm">
                    Create <ArrowRight className="w-3 h-3" />
                </div>

                {/* Desktop Only: CTA Button */}
                <div className="hidden md:inline-flex absolute bottom-6 right-6 items-center gap-2 text-sm font-bold text-white bg-white/10 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full group-hover:bg-squido-prime group-hover:border-squido-prime group-hover:text-white transition-all shadow-lg duration-300">
                    Create Video <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </Link>
    )
}

export default function HeroGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-12 md:grid-rows-[180px_1fr] gap-3 md:gap-6 w-full h-auto md:h-[340px]">

            {/* 1. Video Gen Card */}
            <VideoGenCard />

            {/* 2. Image Gen Card */}
            <Link
                href="/ai-image-generator"
                className="col-span-1 md:col-start-8 md:col-span-5 md:row-span-1 group relative h-[160px] md:h-full rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card transition-all hover:shadow-glow-sm"
            >
                {/* Layer 0: Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-[center_35%] transition-all duration-700 opacity-100 group-hover:scale-110"
                    style={{ backgroundImage: 'url("/materials/homepage/image-gen.webp")' }}
                />
                {/* Layer 1: Gradient Overlay - Stronger top mask for yellow backgrounds */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/20 to-transparent opacity-90 transition-opacity z-10"></div>
                <div className="relative z-10 p-4 md:p-6 flex flex-col justify-between h-full">
                    <div className="w-full">
                        <h3 className="text-lg md:text-3xl font-black text-white mb-1 tracking-tight leading-tight drop-shadow-xl">Image Gen</h3>
                        <p className="hidden md:block text-sm text-white/90 font-medium drop-shadow-lg">Generate professional images with the latest AI models</p>
                    </div>
                    {/* Mobile Only: CTA Button (Micro) */}
                    <div className="md:hidden self-end inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-sm">
                        Generate <ArrowRight className="w-3 h-3" />
                    </div>

                    {/* Desktop Only: CTA Button (Pink Accent) */}
                    <div className="hidden md:inline-flex absolute bottom-6 right-6 items-center gap-2 text-sm font-bold text-white bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full group-hover:bg-squido-pink group-hover:border-squido-pink group-hover:text-white transition-all shadow-lg duration-300">
                        Generate Image <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </Link>

            {/* 3. My Creations Card */}
            <Link
                href="/my-creations"
                className="col-span-1 md:col-start-8 md:col-span-5 md:row-span-1 group relative h-[160px] md:h-full rounded-2xl md:rounded-3xl overflow-hidden bg-squido-card transition-all hover:shadow-glow-sm"
            >
                {/* Layer 0: Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-100 group-hover:scale-110"
                    style={{ backgroundImage: 'url("/materials/homepage/my-creations.webp")' }}
                />
                {/* Layer 1: Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/20 to-transparent opacity-90 transition-opacity z-10"></div>
                <div className="relative z-10 p-4 md:p-6 flex flex-col justify-between h-full">
                    <div className="w-full">
                        <h3 className="text-lg md:text-3xl font-black text-white mb-1 tracking-tight leading-tight drop-shadow-xl">My Creations</h3>
                        <p className="hidden md:block text-sm text-white/90 font-medium drop-shadow-lg">Manage your visual assets</p>
                    </div>
                    {/* Mobile Only: CTA Button (Micro) */}
                    <div className="md:hidden self-end inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/20 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-sm">
                        Library <ArrowRight className="w-3 h-3" />
                    </div>

                    {/* Desktop Only: CTA Button (Cyan Accent) */}
                    <div className="hidden md:inline-flex absolute bottom-6 right-6 items-center gap-2 text-sm font-bold text-white bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full group-hover:bg-squido-cyan group-hover:border-squido-cyan group-hover:text-white transition-all shadow-lg duration-300">
                        View <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </Link>

        </div>
    );
}
