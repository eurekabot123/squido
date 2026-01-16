'use client'

import { usePricingModal } from '@/contexts/PricingModalContext'
import PricingModal from './PricingModal'

export default function PricingModalController() {
  const { isOpen, closePricingModal } = usePricingModal()

  return (
    <PricingModal
      isOpen={isOpen}
      onClose={closePricingModal}
    />
  )
}