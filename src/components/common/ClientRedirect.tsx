'use client';

import { useEffect } from 'react';

export default function ClientRedirect() {
  useEffect(() => {
    // 在客户端打开弹窗
    if (typeof window !== 'undefined' && window.openPricingModal) {
      window.openPricingModal();
    }
  }, []);
  
  return null;
} 