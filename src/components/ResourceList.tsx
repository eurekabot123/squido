'use client'

import { RESOURCE_CATEGORIES, BLOG_POSTS, TUTORIALS, GUIDES, VIDEO_TUTORIALS } from '@/data/resources'
import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

type CategoryId = 'all' | 'blog' | 'tutorial' | 'guide' | 'video'

export default function ResourceList() {
  const t = useTranslations('resource')
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all')

  // 获取所有资源
  const allResources = [
    ...BLOG_POSTS,
    ...TUTORIALS,
    ...GUIDES,
    ...VIDEO_TUTORIALS
  ]

  // 根据分类筛选资源
  const filteredResources = selectedCategory === 'all' 
    ? allResources 
    : allResources.filter(resource => resource.type === selectedCategory)

  return (
    <div className="max-w-7xl mx-auto">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
            selectedCategory === 'all'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'bg-zinc-900/50 border border-zinc-800 text-gray-400 hover:text-white hover:border-zinc-700'
          }`}
        >
          {t('filter.all')}
        </button>
        {RESOURCE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id as CategoryId)}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'bg-zinc-900/50 border border-zinc-800 text-gray-400 hover:text-white hover:border-zinc-700'
            }`}
          >
            <span>{category.icon}</span>
            <span>{t(`filter.${category.id}`)}</span>
            <span className="text-xs opacity-70">({category.count})</span>
          </button>
        ))}
      </div>

      {/* Resources List */}
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <Link
              key={resource.id}
              href={`/resource/${resource.slug}`}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all"
            >
              {/* 只在非 blog 类型时显示缩略图 */}
              {resource.thumbnail && resource.type !== 'blog' && (
                <div className="aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20">
                  <img 
                    src={resource.thumbnail} 
                    alt={resource.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-2.5 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300">
                    {resource.type}
                  </span>
                  {resource.readTime && (
                    <span className="text-xs text-gray-500">{resource.readTime}</span>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {resource.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{resource.author}</span>
                  <span>{resource.publishedAt}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        // Empty State
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-zinc-900/50 border border-zinc-800 rounded-full mb-6">
            <span className="text-4xl">
              {selectedCategory === 'all' 
                ? '📚' 
                : RESOURCE_CATEGORIES.find(c => c.id === selectedCategory)?.icon}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">
            {selectedCategory === 'all' ? t('empty.noResources') : t('empty.comingSoon')}
          </h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            {t('empty.description')}{' '}
            {selectedCategory === 'all' ? t('empty.descriptionAll') : t(`filter.${selectedCategory}`).toLowerCase()}!
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {t('empty.cta')}
          </Link>
        </div>
      )}
    </div>
  )
}

