'use client';

import { useState } from 'react';
import { X, Clock, Copy, Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Portal from '@/components/Portal';

interface SupportModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SupportModal({ isOpen, onClose }: SupportModalProps) {
    const t = useTranslations('footer');
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText('hello@impressone.org');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!isOpen) return null;

    return (
        <Portal>
            <div
                className="fixed inset-0 z-[9999] overflow-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
                onClick={onClose}
            >
                <div
                    className="bg-squido-card border border-squido-border rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Modal Header */}
                    <div className="flex justify-between items-center px-6 py-5 border-b border-squido-border bg-squido-bg/50">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            {t('customerSupportModalTitle')}
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-squido-text-dim hover:text-white transition-colors p-1 hover:bg-white/5 rounded-lg"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Modal Content */}
                    <div className="px-6 py-8">
                        <p className="text-squido-text-dim mb-6 leading-relaxed">
                            {t('customerSupportModalDesc')}
                        </p>

                        {/* Support Email Box */}
                        <div className="bg-squido-bg border border-squido-border rounded-xl p-4 mb-3 flex items-center justify-between gap-3 group hover:border-squido-prime/50 transition-colors">
                            <span className="text-squido-prime font-bold text-lg truncate flex-1 text-center sm:text-left">
                                hello@impressone.org
                            </span>
                            <button
                                onClick={handleCopy}
                                className="p-2 hover:bg-white/10 rounded-lg text-squido-text-dim hover:text-white transition-colors relative flex-shrink-0"
                                title="Copy Email"
                            >
                                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Reply Badge - Moved below box for cleaner layout */}
                        <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-400/90 mb-6">
                            <Clock className="w-3 h-3" />
                            <span>Replies within 24h</span>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full bg-gradient-to-r from-squido-prime to-squido-purple text-white py-3 px-4 rounded-xl font-semibold hover:shadow-glow transition-all active:scale-[0.98]"
                        >
                            {t('customerSupportModalClose')}
                        </button>
                    </div>
                </div>
            </div>
        </Portal>
    );
}
