'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import PricingCards from './PricingCards'

interface PricingModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PricingModal({ isOpen, onClose }: PricingModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] animate-in fade-in duration-200" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-[101] max-h-[90vh] w-full max-w-6xl translate-x-[-50%] translate-y-[-50%] overflow-y-auto rounded-3xl bg-squido-bg/95 border border-squido-border p-4 md:p-8 shadow-2xl focus:outline-none animate-in zoom-in-95 duration-200">

          <div className="absolute right-4 top-4 z-10">
            <button
              onClick={onClose}
              className="rounded-full bg-squido-card p-2 text-squido-text-dim transition-colors hover:bg-squido-border hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4">
            {/* Small header for modal context */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-white mb-2">Upgrade Your Plan</h2>
              <p className="text-squido-text-dim">Choose the perfect plan for your creative needs</p>
            </div>

            <PricingCards onClose={onClose} />
          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}