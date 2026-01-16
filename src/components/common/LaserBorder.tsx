import React from 'react'

interface LaserBorderProps {
  active?: boolean
  children: React.ReactNode
  speed?: number // 转速（秒），默认2.5秒
  className?: string
}

export default function LaserBorder({ 
  active = false, 
  children, 
  speed = 2.5,
  className = '' 
}: LaserBorderProps) {
  return (
    <div className={`laser-border-wrapper ${className}`}>
      {children}
      
      {active && (
        <style jsx>{`
          .laser-border-wrapper {
            position: relative;
          }
          
          .laser-border-wrapper::before {
            content: '';
            position: absolute;
            inset: -2px;
            border-radius: inherit;
            padding: 2px;
            background: conic-gradient(
              from 0deg,
              transparent 0%,
              transparent 70%,
              rgba(168, 85, 247, 0.8) 80%,
              rgba(236, 72, 153, 0.9) 90%,
              rgba(168, 85, 247, 0.8) 95%,
              transparent 100%
            );
            -webkit-mask: 
              linear-gradient(#fff 0 0) content-box, 
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask: 
              linear-gradient(#fff 0 0) content-box, 
              linear-gradient(#fff 0 0);
            mask-composite: exclude;
            pointer-events: none;
            animation: laser-rotate ${speed}s linear infinite;
            will-change: transform;
          }
          
          .laser-border-wrapper::after {
            content: '';
            position: absolute;
            inset: -2px;
            border-radius: inherit;
            padding: 2px;
            background: conic-gradient(
              from 0deg,
              transparent 0%,
              transparent 70%,
              rgba(168, 85, 247, 0.4) 80%,
              rgba(236, 72, 153, 0.5) 90%,
              rgba(168, 85, 247, 0.4) 95%,
              transparent 100%
            );
            -webkit-mask: 
              linear-gradient(#fff 0 0) content-box, 
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask: 
              linear-gradient(#fff 0 0) content-box, 
              linear-gradient(#fff 0 0);
            mask-composite: exclude;
            pointer-events: none;
            animation: laser-rotate ${speed}s linear infinite;
            filter: blur(8px);
            opacity: 0.6;
            will-change: transform;
          }
          
          @keyframes laser-rotate {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}</style>
      )}
    </div>
  )
}

