'use client'

import { useEffect, useState } from 'react'
import { Clock, Film } from 'lucide-react'
import { HOMEPAGE_VIDEOS, VideoExample } from '@/data/videoGallery'
import Image from 'next/image'

// Props接口定义 - 支持自定义配置
interface VideoShowcaseProps {
  videos?: VideoExample[]
  title?: string
  description?: string
}

export default function VideoShowcase({ 
  videos = HOMEPAGE_VIDEOS, // 默认使用首页视频，保持向后兼容
  title = "Sora 2 AI Video Gallery",
  description = "Explore stunning videos created with Sora 2 AI. From cinematic landscapes to abstract art, Sora 2 AI showcases what's possible when you combine creativity with advanced AI technology. Each video demonstrates the power of Sora 2 AI in transforming text into visual masterpieces."
}: VideoShowcaseProps) {
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const handleChange = () => setIsMobile(mediaQuery.matches)
    handleChange()
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return (
    <section id="showcase" className="py-20 px-4 bg-gradient-to-b from-black to-purple-950/20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all hover:scale-105"
            >
              {/* Video Display */}
              <div className="relative aspect-video bg-gradient-to-br from-purple-900/40 to-pink-900/40 flex items-center justify-center overflow-hidden">
                {hoveredVideo === video.id && !isMobile ? (
                  // Hover: 播放视频
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    poster={video.poster}
                    className="absolute inset-0 w-full h-full object-cover"
                    src={video.video}
                  />
                ) : (
                  // 默认: 显示封面图
                  <>
                    <Image
                      src={video.poster}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      priority={false}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                    <svg 
                      className="w-16 h-16 z-10 group-hover:scale-110 transition-transform" 
                      viewBox="0 0 48 48" 
                      fill="none"
                    >
                      <path 
                        d="M18 12L18 36L36 24L18 12Z" 
                        fill="white" 
                        fillOpacity="0.85"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute bottom-3 right-3 flex items-center space-x-2 text-xs">
                      <span className="bg-black/60 px-2 py-1 rounded flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{video.duration}</span>
                      </span>
                      <span className="bg-black/60 px-2 py-1 rounded flex items-center space-x-1">
                        <Film className="w-3 h-3" />
                        <span>{video.resolution}</span>
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2">
                  <span className="text-gray-500">Prompt:</span> {video.prompt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

