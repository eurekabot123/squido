'use client'

import React from 'react'
import { Sparkles, ExternalLink } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function VideoGenerator() {
  const t = useTranslations('generator')

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="text-center space-y-8">
        <div className="inline-flex items-center justify-center p-4 bg-squido-prime/10 rounded-full mb-6">
          <Sparkles className="w-12 h-12 text-squido-prime" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Squido AI Video Generator
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
          Experience the power of AI video generation. Create stunning videos from text or images in seconds.
        </p>

        <a
          href="https://squido.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-squido-prime to-squido-cyan text-white rounded-xl font-bold text-lg hover:opacity-90 transition-opacity"
        >
          Try it on squido.ai
          <ExternalLink className="w-5 h-5" />
        </a>

        <div className="mt-16 p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-sm">
          <p className="text-gray-500">
            This repository contains the frontend structure of the Squido platform.
            <br />
            For the full application with active generation capabilities, please visit our official website.
          </p>
        </div>
      </div>
    </div>
  )
}