// global.d.ts
export {}; // 确保文件被视为模块

declare global {
  interface Window {
    $showServiceInterruptionNotice: () => void; // 根据实际类型调整
    $hiddenServiceInterruptionNotice: () => void;
    $showPricingModal: () => void; // 根据实际类型调整

    openPricingModal?: () => void; // 添加问号使其成为可选属性
    closePricingModal?: () => void; // 添加关闭弹窗方法
  }
}