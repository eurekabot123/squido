import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Resource } from '@/data/resources';

// 内容目录的根路径
const contentDirectory = path.join(process.cwd(), 'content');

/**
 * 获取指定分类的所有文章
 * @param category - 文章分类 (blog, tutorial, guide, video)
 * @returns 文章元数据数组
 */
export async function getArticlesByCategory(category: 'blog' | 'tutorial' | 'guide' | 'video'): Promise<Resource[]> {
  const categoryPath = path.join(contentDirectory, category);
  
  // 检查目录是否存在
  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const files = fs.readdirSync(categoryPath);
  
  const articles = files
    .filter(file => file.endsWith('.mdx') || file.endsWith('.md'))
    .map(file => {
      const filePath = path.join(categoryPath, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      
      return {
        id: data.slug || file.replace(/\.mdx?$/, ''),
        title: data.title,
        description: data.description,
        type: category,
        slug: data.slug,
        thumbnail: data.thumbnail,
        author: data.author,
        publishedAt: data.publishedAt,
        tags: data.tags,
        readTime: data.readTime,
        difficulty: data.difficulty,
      } as Resource;
    })
    // 按发布日期降序排序
    .sort((a, b) => {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });

  return articles;
}

/**
 * 获取所有文章
 * @returns 所有文章元数据数组
 */
export async function getAllArticles(): Promise<Resource[]> {
  const categories: Array<'blog' | 'tutorial' | 'guide' | 'video'> = ['blog', 'tutorial', 'guide', 'video'];
  const allArticles: Resource[] = [];

  for (const category of categories) {
    const articles = await getArticlesByCategory(category);
    allArticles.push(...articles);
  }

  return allArticles.sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

/**
 * 根据 slug 获取单篇文章（支持多语言）
 * @param slug - 文章的 slug
 * @param locale - 语言代码（如 'ja', 'ko'），默认 'en'
 * @param category - 可选，指定分类可提高查找效率
 * @returns 文章内容和元数据
 */
export async function getArticleBySlug(slug: string, locale: string = 'en', category?: 'blog' | 'tutorial' | 'guide' | 'video') {
  const categories = category ? [category] : ['blog', 'tutorial', 'guide', 'video'];
  
  for (const cat of categories) {
    const categoryPath = path.join(contentDirectory, cat);
    
    if (!fs.existsSync(categoryPath)) {
      continue;
    }

    const files = fs.readdirSync(categoryPath);
    
    // 优先查找带语言后缀的文件（如 sora-android-app.ja.mdx）
    let file = null;
    if (locale !== 'en') {
      file = files.find(f => {
        // 查找 {slug}.{locale}.mdx 格式的文件
        const baseFileName = f.replace(/\.mdx?$/, '');
        if (baseFileName === `${slug}.${locale}`) {
          const filePath = path.join(categoryPath, f);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const { data } = matter(fileContents);
          return data.slug === slug;
        }
        return false;
      });
    }
    
    // 如果没有找到本地化版本，回退到默认英文版
    if (!file) {
      file = files.find(f => {
        // 查找不带语言后缀的文件（默认英文版）
        const baseFileName = f.replace(/\.mdx?$/, '');
        // 确保不匹配带语言后缀的文件
        if (baseFileName === slug || (!baseFileName.includes('.') && baseFileName === slug)) {
          const filePath = path.join(categoryPath, f);
          const fileContents = fs.readFileSync(filePath, 'utf8');
          const { data } = matter(fileContents);
          return data.slug === slug;
        }
        return false;
      });
    }

    if (file) {
      const filePath = path.join(categoryPath, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        metadata: {
          id: data.slug,
          title: data.title,
          description: data.description,
          type: cat,
          slug: data.slug,
          thumbnail: data.thumbnail,
          author: data.author,
          publishedAt: data.publishedAt,
          tags: data.tags,
          readTime: data.readTime,
          difficulty: data.difficulty,
        } as Resource,
        content,
      };
    }
  }

  return null;
}

/**
 * 获取所有文章的 slugs（用于静态路径生成）
 * @returns slug 数组
 */
export async function getAllArticleSlugs(): Promise<string[]> {
  const articles = await getAllArticles();
  return articles.map(article => article.slug);
}

/**
 * 获取相关文章推荐
 * @param currentSlug - 当前文章的 slug
 * @param locale - 语言代码（如 'ja', 'ko'），默认 'en'
 * @param limit - 返回数量限制，默认 3
 * @returns 相关文章数组
 */
export async function getRelatedArticles(currentSlug: string, locale: string = 'en', limit: number = 3): Promise<Resource[]> {
  const currentArticle = await getArticleBySlug(currentSlug, locale);
  if (!currentArticle) return [];

  const allArticles = await getAllArticles();
  
  // 过滤掉当前文章
  const otherArticles = allArticles.filter(article => article.slug !== currentSlug);
  
  // 简单的相关性算法：同类型的文章优先
  const relatedArticles = otherArticles
    .sort((a, b) => {
      // 同类型的文章权重更高
      const aScore = a.type === currentArticle.metadata.type ? 1 : 0;
      const bScore = b.type === currentArticle.metadata.type ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, limit);

  return relatedArticles;
}

