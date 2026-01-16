'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
    {
        question: "How much does Sora 2 cost on Squido AI?",
        answer: "Sora 2 is accessible via various tiers. Our Free tier grants daily credits for 720p 15-second generations. Premium plans unlock Pro capabilities, including 1080p resolution, 20-second extended clips, and priority queue-free access, ensuring seamless creativity without the wait."
    },
    {
        question: "How can I access Sora 2 without waiting in queue?",
        answer: "Pro subscribers on Squido AI enjoy immediate, queue-free generation privileges. As an aggregator platform, we leverage optimized resource pools to minimize wait times for all users, but Pro members always get front-of-line access for instant creation."
    },
    {
        question: "Who owns the copyright for videos I generate?",
        answer: "You retain full ownership of the content you create with Sora 2 on Squido AI. We facilitate the generation, but the intellectual property is yours. However, please note that OpenAI reserves rights for model training purposes unless specific opt-out measures are taken."
    },
    {
        question: "Is Sora 2 available in my country?",
        answer: "While OpenAI's direct access is limited to select regions (U.S., Canada, Japan, etc.), Squido AI extends access globally. We bridge the gap, allowing creators worldwide to experience Sora 2's capabilities without regional restrictions."
    },
    {
        question: "Can Sora 2 generate videos longer than 20 seconds?",
        answer: "Currently, the Sora 2 Pro model is capped at 20 seconds per single generation to ensure maximum coherence and physics stability. However, users often chain multiple generations using our stitching tools or external editing software to create longer narratives."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    // Generate JSON-LD Schema for SEO
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section className="w-full max-w-3xl mx-auto px-4 py-16">
            <h2 className="text-3xl font-bold text-center text-white mb-12">
                Frequently Asked Questions
            </h2>

            {/* Accordion */}
            <div className="space-y-4">
                {FAQS.map((faq, index) => (
                    <div
                        key={index}
                        className="bg-zinc-900/40 border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/10"
                    >
                        <button
                            onClick={() => toggleAccordion(index)}
                            className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                        >
                            <span className="text-lg font-medium text-zinc-200 pr-8">
                                {faq.question}
                            </span>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-squido-prime flex-shrink-0" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-zinc-500 flex-shrink-0" />
                            )}
                        </button>

                        <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <div className="p-5 pt-0 text-zinc-400 leading-relaxed text-base">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* SEO Schema Injection */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
        </section>
    );
}
