'use client';

import { useRouter } from '@/i18n/routing';

interface PricingLinkProps {
  children: React.ReactNode;
  className?: string;
  checkLogin?: boolean;
}

export default function PricingLink({ children, className, checkLogin = false }: PricingLinkProps) {
  const router = useRouter();
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // 检查登录状态
    if (checkLogin) {
      const credits = localStorage.getItem("credits");
      if (credits == undefined) {
        const currentPath = window.location.pathname;
        router.replace(`${currentPath}?login=${Date.now()}` as any);
        return;
      }
    }
    
    // 调用全局方法打开弹窗
    if (typeof window !== 'undefined' && window.openPricingModal) {
      window.openPricingModal();
    }
  };
  
  return (
    <a 
      href="#" 
      onClick={handleClick} 
      className={className}
    >
      {children}
    </a>
  );
} 