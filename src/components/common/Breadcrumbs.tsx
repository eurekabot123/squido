'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
    items: {
        label: string;
        href?: string;
    }[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
    // Generate JSON-LD for Breadcrumbs
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.label,
            "item": item.href ? `https://squido.ai${item.href}` : undefined
        }))
    };

    return (
        <nav aria-label="Breadcrumb" className="w-full max-w-7xl mx-auto px-4 py-4">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ol className="flex items-center space-x-2 text-sm text-zinc-500">
                <li>
                    <Link href="/" className="hover:text-squido-prime transition-colors flex items-center gap-1">
                        <Home className="w-4 h-4" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>
                {items.map((item, index) => (
                    <li key={index} className="flex items-center">
                        <ChevronRight className="w-4 h-4 mx-1 text-zinc-600" />
                        {item.href ? (
                            <Link href={item.href} className="hover:text-squido-prime transition-colors">
                                {item.label}
                            </Link>
                        ) : (
                            <span className="text-zinc-300 font-medium" aria-current="page">
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
