'use client'

import React, { useState } from 'react'
import MediaCard from './MediaCard'
import Lightbox from './Lightbox'

// 临时模拟数据，用于展示布局效果
const MOCK_ITEMS = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    // Random heights for masonry effect
    imageUrl: `https://picsum.photos/seed/${i + 100}/${i % 2 === 0 ? 800 : 600}/${i % 3 === 0 ? 1000 : 700}`,
    type: i % 3 === 0 ? 'video' : 'image' as 'video' | 'image',
    prompt: "A futuristic city floating in deep space, neon lights, cyberpunk aesthetic, cinematic lighting, 8k resolution...",
    createdAt: "2 hours ago",
    model: i % 3 === 0 ? "Sora 2" : "Flux Pro"
}))

export default function GalleryGrid() {
    const [selectedItem, setSelectedItem] = useState<any>(null)

    return (
        <div className="w-full">
            {/* 
        Hero-First Layout Strategy:
        使用 columns-count 实现真正的瀑布流效果 (Masonry)
      */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 px-4 sm:px-0">

                {MOCK_ITEMS.map((item) => (
                    <MediaCard
                        key={item.id}
                        item={item}
                        onClick={() => setSelectedItem(item)}
                    />
                ))}

            </div>

            {/* Helper Text for Dev */}
            <div className="text-center mt-12 text-zinc-600 text-sm">
                <p>Deep Space Gallery Layout • CSS Columns Implementation</p>
            </div>

            {/* Lightbox Modal */}
            <Lightbox
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                item={selectedItem}
            />
        </div>
    )
}
