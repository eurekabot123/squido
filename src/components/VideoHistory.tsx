'use client'

import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

export default function VideoHistory() {
  const t = useTranslations('history')
  const router = useRouter()
  // Mock empty history
  const [history] = useState([])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md px-4">
        <Sparkles className="w-16 h-16 text-purple-400 mx-auto" />
        <h2 className="text-2xl font-bold text-white">No videos yet</h2>
        <p className="text-gray-400">Create your first video to see it here.</p>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white rounded-xl font-semibold transition-all"
        >
          Create Now
        </button>
      </div>
    </div>
  )
}
