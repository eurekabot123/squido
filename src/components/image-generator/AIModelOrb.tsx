import React from 'react';
import { motion } from 'framer-motion';

export default function AIModelOrb() {
    return (
        <div className="relative w-64 h-64 flex items-center justify-center pointer-events-none select-none">

            {/* --- 1. The Atomic Core (Hollow Wireframes) --- */}

            {/* Ring 1: Slow, large, very thin */}
            <motion.div
                className="absolute w-32 h-32 border-[0.5px] border-white/20 rounded-full"
                style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
                animate={{
                    rotate: 360,
                    borderRadius: [
                        "60% 40% 30% 70% / 60% 30% 70% 40%",
                        "30% 60% 70% 40% / 50% 60% 30% 60%",
                        "60% 40% 30% 70% / 60% 30% 70% 40%"
                    ]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* Ring 2: Tilted, slightly smaller, brighter */}
            <motion.div
                className="absolute w-24 h-24 border border-white/30 rounded-full"
                style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
                animate={{
                    rotate: -360,
                    scale: [0.9, 1.1, 0.9],
                    borderRadius: [
                        "40% 60% 70% 30% / 40% 50% 60% 50%",
                        "50% 30% 30% 70% / 60% 40% 60% 40%",
                        "40% 60% 70% 30% / 40% 50% 60% 50%"
                    ]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* Ring 3: The "Nucleus" - faint inner glow */}
            <motion.div
                className="absolute w-16 h-16 border border-white/10 rounded-full bg-white/5 blur-sm"
                animate={{
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />


            {/* --- 2. The Particle Cloud (Electrons) --- */}

            {/* Particle 1: Wide elliptical orbit */}
            <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
                <motion.div
                    className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    initial={{ x: 60, y: 0 }}
                    animate={{
                        y: [-20, 20, -20],
                        scale: [1, 0.8, 1], // Simulate depth (far/near)
                        opacity: [1, 0.5, 1]
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* Particle 2: Tight, fast, opposing orbit */}
            <div className="absolute inset-0 animate-[spin_7s_linear_infinite_reverse]">
                <motion.div
                    className="absolute top-1/2 left-1/2 w-1 h-1 bg-cyan-200 rounded-full shadow-[0_0_8px_rgba(165,243,252,0.8)]"
                    initial={{ x: 40, y: 10 }}
                    animate={{
                        y: [15, -15, 15],
                        x: [40, 30, 40]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* Particle 3: Vertical/Diagonal orbit (Chaos factor) */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-1 h-1 bg-purple-200/80 rounded-full"
                animate={{
                    x: [0, 50, 0, -50, 0],
                    y: [-50, 0, 50, 0, -50],
                    scale: [0.5, 1, 0.5, 1, 0.5],
                    opacity: [0.2, 0.8, 0.2, 0.8, 0.2]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />

            {/* --- 3. Atmosphere (Subtle Fog) --- */}
            <div className="absolute w-40 h-40 bg-white/5 blur-3xl rounded-full opacity-10 animate-pulse" />

        </div>
    );
}
