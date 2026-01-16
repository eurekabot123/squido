import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // 支持的语言列表 - 英语、日语、韩语、印地语、俄语、德语、西班牙语、葡萄牙语、阿拉伯语、印尼语、法语
  locales: ['en'],

  // 默认语言
  defaultLocale: 'en',

  // 设置前缀策略
  localePrefix: 'as-needed',

  // 定义路由映射 - 只保留 Sora 2 AI 相关的页面
  pathnames: {
    '/': '/',
    '/showcase': '/showcase',
    '/my-creations': '/my-creations',
    '/resource': '/resource',
    '/pricing': '/pricing',
    '/terms': '/terms',
    '/privacy': '/privacy',
    '/refund': '/refund',
    '/media-partner': '/media-partner',
    '/prompts': '/prompts',
    '/ai-image-generator': '/ai-image-generator',
    '/ai-video-generator': '/ai-video-generator',
    '/manage-subscription': '/manage-subscription',
  }
} as const);

// 导出导航相关的工具函数
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
