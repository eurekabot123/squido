'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQ() {
  const t = useTranslations('faq')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqItems: FAQItem[] = [
    {
      question: t('q1.question'),
      answer: t('q1.answer')
    },
    {
      question: t('q2.question'),
      answer: t('q2.answer')
    },
    {
      question: t('q3.question'),
      answer: t('q3.answer')
    },
    {
      question: t('q4.question'),
      answer: t('q4.answer')
    },
    {
      question: t('q5.question'),
      answer: t('q5.answer')
    },
    {
      question: t('q6.question'),
      answer: t('q6.answer')
    },
    {
      question: t('q7.question'),
      answer: t('q7.answer')
    },
    {
      question: t('q8.question'),
      answer: t('q8.answer')
    },
    {
      question: t('q9.question'),
      answer: t('q9.answer')
    }
  ]

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-32 px-4 bg-squido-bg border-t border-squido-border relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-squido-prime/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white">
            <span className="bg-gradient-to-r from-squido-prime via-white to-squido-pink bg-clip-text text-transparent">
              {t('title')}
            </span>
          </h2>
          <p className="text-squido-text-dim text-lg">
            {t('subtitle')}
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`
                group rounded-2xl overflow-hidden border transition-all duration-300
                ${openIndex === index
                  ? 'bg-squido-card border-squido-prime/30 shadow-glow-sm'
                  : 'bg-squido-card/50 border-squido-border hover:border-squido-border/80 hover:bg-squido-card'
                }
              `}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className={`text-lg font-bold pr-8 transition-colors ${openIndex === index ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                  {item.question}
                </span>
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300
                  ${openIndex === index
                    ? 'bg-squido-prime text-white border-squido-prime rotate-180'
                    : 'bg-squido-bg border-squido-border text-squido-text-dim group-hover:border-squido-prime/50 group-hover:text-squido-prime'
                  }
                `}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="px-8 pb-8 text-squido-text-dim leading-relaxed border-t border-squido-border/30 pt-4">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
