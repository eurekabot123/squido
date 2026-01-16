'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PricingCards from './PricingCards'

export default function Pricing() {
  return (
    <main className="min-h-screen bg-squido-bg relative overflow-hidden font-sans">
      {/* Global Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-squido-pink/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50" />
      <div className="absolute top-[20%] right-0 w-[800px] h-[600px] bg-squido-orange/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen opacity-50" />

      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8 px-4 relative z-10">
        <div className="container mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-squido-pink via-squido-orange to-squido-purple animate-gradient">
              Simple Pricing, Full Power
            </span>
          </h1>
          <p className="text-xl text-squido-text-dim max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Same powerful features for every plan. Just choose your capacity.
          </p>
        </div>
      </section>

      {/* Reusable Pricing Component */}
      <PricingCards />

      <Footer />
    </main>
  );
}