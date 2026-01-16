'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { promptLibrary } from '@/data/prompts'
import { useTranslations } from 'next-intl'
import { Copy, Check, Send } from 'lucide-react'

export default function PromptLibrary() {
  const t = useTranslations('prompts')
  const [promptInput, setPromptInput] = useState('')
  const [nameInput, setNameInput] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!promptInput.trim()) {
      setStatus('error')
      return
    }

    setStatus('success')
    setPromptInput('')
    setNameInput('')
    setTimeout(() => setStatus('idle'), 4000)
  }

  const handleCopy = async (body: string, id: string) => {
    try {
      await navigator.clipboard.writeText(body)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (error) {
      console.error('Failed to copy prompt', error)
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto text-center space-y-4 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-lime-300">{t('title')}</p>
          <h1 className="text-4xl md:text-5xl font-bold">{t('subtitle')}</h1>
          <p className="text-gray-300 text-lg">
            Browse field-tested prompts, remix them for your next project, or share your own to inspire the community.
          </p>
        </div>
      </section>

      <section className="pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-8 shadow-lg">
            <div className="flex flex-col gap-2 mb-6">
              <p className="text-sm uppercase tracking-[0.4em] text-purple-300">{t('submit.title')}</p>
              <h2 className="text-3xl font-semibold">Drop your favorite prompt</h2>
              <p className="text-gray-400">{t('submit.description')}</p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <textarea
                className="w-full rounded-2xl bg-black/40 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition h-40 p-4 text-gray-100 placeholder-gray-500"
                placeholder={t('submit.placeholder')}
                value={promptInput}
                onChange={(event) => setPromptInput(event.target.value)}
              />
              <input
                type="text"
                className="w-full rounded-2xl bg-black/40 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition p-4 text-gray-100 placeholder-gray-500"
                placeholder={t('submit.namePlaceholder')}
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold hover:opacity-90 transition"
              >
                <Send className="w-4 h-4" />
                {t('submit.button')}
              </button>
            </form>

            {status === 'error' && (
              <p className="mt-4 text-sm text-red-400">{t('submit.error')}</p>
            )}
            {status === 'success' && (
              <p className="mt-4 text-sm text-lime-300">{t('submit.success')}</p>
            )}
          </div>
        </div>
      </section>

      <section className="pb-24 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-purple-300">{t('library.title')}</p>
              <h2 className="text-3xl font-semibold">Curated by the community</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {promptLibrary.map((prompt) => (
              <div key={prompt.id} className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{prompt.aspect}</p>
                  <h3 className="text-2xl font-semibold">{prompt.title}</h3>
                  <p className="text-sm text-gray-400">{prompt.model} • {prompt.credits}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {prompt.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-xs tracking-wide uppercase text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-200 text-sm leading-relaxed flex-1">{prompt.body}</p>
                <button
                  onClick={() => handleCopy(prompt.body, prompt.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl border border-white/10 hover:border-purple-400 text-sm text-white transition"
                >
                  {copiedId === prompt.id ? (
                    <>
                      <Check className="w-4 h-4 text-lime-300" />
                      {t('library.copied')}
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {t('library.copy')}
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
