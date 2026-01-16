'use client'

import { useState } from 'react'
import { Link } from '@/i18n/routing'
import { Github, Twitter, Youtube, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import SupportModal from '@/components/modals/SupportModal';

export default function Footer() {
  const t = useTranslations('footer');
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  return (
    <footer className="bg-squido-bg mt-0 pt-20 pb-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h3 className="text-3xl font-black tracking-tighter bg-gradient-to-r from-squido-prime to-squido-pink bg-clip-text text-transparent">
              Squido AI
            </h3>
            <p className="text-squido-text-dim max-w-sm leading-relaxed text-sm">
              {t('description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-squido-card border border-squido-border flex items-center justify-center text-squido-text-dim hover:text-white hover:border-squido-prime/50 hover:bg-squido-prime/10 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-squido-card border border-squido-border flex items-center justify-center text-squido-text-dim hover:text-white hover:border-squido-prime/50 hover:bg-squido-prime/10 transition-all duration-300">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-squido-card border border-squido-border flex items-center justify-center text-squido-text-dim hover:text-white hover:border-squido-prime/50 hover:bg-squido-prime/10 transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-wide">{t('product')}</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/pricing" className="text-squido-text-dim hover:text-squido-prime transition-colors">
                  {t('pricing')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-squido-text-dim hover:text-squido-prime transition-colors">
                  {t('privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-squido-text-dim hover:text-squido-prime transition-colors">
                  {t('termsOfService')}
                </Link>
              </li>
              <li>
                <Link href="/media-partner" className="text-squido-text-dim hover:text-squido-prime transition-colors">
                  {t('mediaPartner')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 tracking-wide">{t('support')}</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <button
                  onClick={() => setShowSupportModal(true)}
                  className="text-squido-text-dim hover:text-squido-prime transition-colors cursor-pointer text-left"
                >
                  {t('customerSupport')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setShowBillingModal(true)}
                  className="text-squido-text-dim hover:text-squido-prime transition-colors cursor-pointer text-left"
                >
                  {t('billing')}
                </button>
              </li>
              <li>
                <Link href="/refund" className="text-squido-text-dim hover:text-squido-prime transition-colors">
                  {t('refundPolicy')}
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 text-center text-squido-text-dim/50 text-sm">
          <p>{t('copyright')}</p>
        </div>
      </div>

      {/* Customer Support Modal */}
      <SupportModal isOpen={showSupportModal} onClose={() => setShowSupportModal(false)} />

      {/* Billing Modal */}
      {showBillingModal && (
        <div
          className="fixed inset-0 z-50 overflow-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowBillingModal(false)}
        >
          <div
            className="bg-squido-card border border-squido-border rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-squido-border bg-squido-bg/50">
              <h3 className="text-lg font-bold text-white">{t('billingModalTitle')}</h3>
              <button
                onClick={() => setShowBillingModal(false)}
                className="text-squido-text-dim hover:text-white transition-colors p-1 hover:bg-white/5 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-8">
              <p className="text-squido-text-dim mb-6 leading-relaxed">
                {t('billingModalDesc')}
              </p>
              <div className="bg-squido-bg border border-squido-border rounded-xl p-4 mb-6 flex items-center justify-center">
                <a
                  href="mailto:hello@impressone.org"
                  className="text-squido-prime hover:text-squido-prime/80 transition-colors text-lg font-bold break-all"
                >
                  hello@impressone.org
                </a>
              </div>
              <p className="text-squido-text-dim/60 text-xs mb-6 text-center">
                {t('billingModalNote')}
              </p>
              <button
                onClick={() => setShowBillingModal(false)}
                className="w-full bg-gradient-to-r from-squido-prime to-squido-purple text-white py-3 px-4 rounded-xl font-semibold hover:shadow-glow transition-all active:scale-[0.98]"
              >
                {t('billingModalClose')}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
