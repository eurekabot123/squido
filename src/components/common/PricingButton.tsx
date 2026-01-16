'use client';

import { useRouter } from '@/i18n/routing';
// import { Button } from '@radix-ui/themes';

interface PricingButtonProps {
  children: React.ReactNode;
  className?: string;
  checkLogin?: boolean;
}

export default function PricingButton({ children, className, checkLogin = false }: PricingButtonProps) {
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
    <button 
      onClick={handleClick} 
      className={`${className} flex items-center justify-center cursor-pointer`} 
      color="gray" 
      style={{ 
        backgroundColor: '#262628', 
        color: '#ccf23d', 
        borderRadius: '9999px', 
        padding: '8px 16px', 
        border: 'none',
        fontWeight: 'bold',
        height: '36px',
        minWidth: '90px',
        fontSize: '14px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        whiteSpace: 'nowrap'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = '#3a3a3c';
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = '#262628';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.transform = 'translateY(1px)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      onMouseUp={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
      }}
    >
      {children}
    </button>
  );
} 