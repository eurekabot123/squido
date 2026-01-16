'use client'

import { Link, usePathname } from '@/i18n/routing'
import { Sparkles, Menu, X } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useTranslations, useLocale } from 'next-intl'
import { useParams } from 'next/navigation'
import { usePricingModal } from '@/contexts/PricingModalContext'
import { useState, useEffect } from 'react'
import Portal from '@/components/Portal'

const SignIn = dynamic(() => import("./signIn/index"), {
  ssr: false,
})

export default function Header() {
  const t = useTranslations('header');
  const params = useParams()
  const locale = useLocale();
  const pathname = usePathname();
  const { openPricingModal } = usePricingModal();

  const [credits, setCredits] = useState(-1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClientReady, setIsClientReady] = useState(false)

  // Placeholder fetch function - does nothing
  const fetchUserInfo = async (signal: AbortSignal) => {
    // Logic removed for public repository
  };

  useEffect(() => {
    setIsClientReady(true)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };


  return (

    <header className="fixed top-0 right-0 z-[40] pt-3 pr-4 pb-1 flex justify-end pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-3">
        {isClientReady ? (
          <>
            <div>
              <SignIn credits={credits} fetchUserInfo={fetchUserInfo} />
            </div>
          </>
        ) : (
          <div className="h-9 w-24 bg-white/5 rounded-full animate-pulse"></div>
        )}

        {/* Mobile Menu Toggle (Simplified) */}
        <div className="md:hidden relative z-[220]">
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-white bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-colors"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Navigation Dropdown */}
      {isMobileMenuOpen && (
        <Portal>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] md:hidden animate-in fade-in duration-200 pointer-events-auto"
            onClick={closeMobileMenu}
          />

          {/* Close Button (Portal Version) */}
          <div className="fixed top-3 right-4 z-[10001] md:hidden animate-in fade-in duration-200 pointer-events-auto">
            <button
              onClick={closeMobileMenu}
              className="p-2 text-white bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu Content */}
          <div className="fixed top-20 left-4 right-4 min-w-[360px] z-[10000] md:hidden animate-in slide-in-from-top-4 duration-300 pointer-events-auto">
            <nav className="rounded-2xl p-4 space-y-6 bg-zinc-900 border border-white/10 backdrop-blur-xl shadow-2xl">

              {/* Main Section */}
              <div className="space-y-2">
                <h3 className="px-3 text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                  Main
                </h3>
                <div className="space-y-1">
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${pathname === '/'
                      ? 'bg-white/10 text-white border border-white/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${pathname === '/' ? 'bg-squido-prime text-white' : 'bg-transparent text-gray-500'
                      }`}>
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span>Home</span>
                  </Link>

                  <Link
                    href="/my-creations"
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${pathname?.includes('/my-creations')
                      ? 'bg-white/10 text-white border border-white/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${pathname?.includes('/my-creations') ? 'bg-squido-prime text-white' : 'bg-transparent text-gray-500'
                      }`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span>My Creations</span>
                  </Link>
                </div>
              </div>

              {/* Create Section */}
              <div className="space-y-2">
                <h3 className="px-3 text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                  Create
                </h3>
                <div className="space-y-1">
                  <Link
                    href="/ai-video-generator"
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${pathname?.includes('/ai-video-generator')
                      ? 'bg-white/10 text-white border border-white/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${pathname?.includes('/ai-video-generator') ? 'bg-squido-prime text-white' : 'bg-transparent text-gray-500'
                      }`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span>Video Gen</span>
                  </Link>

                  <Link
                    href="/ai-image-generator"
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${pathname?.includes('/ai-image-generator')
                      ? 'bg-white/10 text-white border border-white/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${pathname?.includes('/ai-image-generator') ? 'bg-squido-prime text-white' : 'bg-transparent text-gray-500'
                      }`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span>Image Gen</span>
                  </Link>

                </div>
              </div>

              {/* Upgrade Plan Button */}
              <div className="pt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    openPricingModal();
                    closeMobileMenu();
                  }}
                  className="w-full bg-gradient-to-r from-squido-prime/20 to-squido-pink/20 border border-squido-prime/30 hover:border-squido-prime/60 rounded-xl p-3 flex items-center gap-3 group transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-squido-prime to-squido-pink p-0.5 flex-shrink-0">
                    <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-squido-prime" fill="currentColor" strokeWidth={0} />
                    </div>
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-white">Upgrade Plan</span>
                    <span className="text-[11px] text-gray-400">Unlock all features</span>
                  </div>
                </button>
              </div>
            </nav>
          </div>
        </Portal>
      )}
    </header>
  )
}
