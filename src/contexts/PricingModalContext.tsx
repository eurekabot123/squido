'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface PricingModalContextType {
  isOpen: boolean
  openPricingModal: () => void
  closePricingModal: () => void
}

const PricingModalContext = createContext<PricingModalContextType | undefined>(undefined)

export function PricingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const openPricingModal = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closePricingModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <PricingModalContext.Provider value={{ isOpen, openPricingModal, closePricingModal }}>
      {children}
    </PricingModalContext.Provider>
  )
}

export function usePricingModal() {
  const context = useContext(PricingModalContext)
  if (context === undefined) {
    throw new Error('usePricingModal must be used within a PricingModalProvider')
  }
  return context
}