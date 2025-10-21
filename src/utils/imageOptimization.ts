/**
 * 图片优化与预加载工具
 * - 提供懒加载、预加载与 URL 尺寸优化
 * - 建议与 LazyImageWrapper 结合使用
 */
import { useEffect } from 'react'

/**
 * 懒加载单张图片
 * @param src 图片地址
 * @returns Promise<string> 加载成功后返回原始地址
 */
export function lazyLoadImage(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(src)
    img.onerror = reject
    img.src = src
  })
}

/**
 * 预加载多张图片
 * @param imageUrls 图片地址数组
 * @returns Promise<void> 所有图片加载完成后解析
 */
export function preloadImages(imageUrls: string[]): Promise<void> {
  return Promise.all(imageUrls.map(lazyLoadImage)).then(() => {})
}

/**
 * 根据目标尺寸优化图片 URL 参数
 * 仅处理包含 `text_to_image` 且带有 `image_size` 参数的 URL
 * @param url 原始图片地址
 * @param size 目标尺寸：'small' | 'medium' | 'large'
 * @returns string 优化后的图片地址
 */
export function getOptimizedImageUrl(url: string, size: 'small' | 'medium' | 'large' = 'medium'): string {
  if (!url || !url.includes('text_to_image')) return url
  
  const sizeParams = {
    small: 'image_size=square',
    medium: 'image_size=landscape_4_3',
    large: 'image_size=landscape_16_9'
  }
  
  return url.replace(/image_size=[^&]*/, sizeParams[size])
}

/**
 * React Hook：在组件挂载时预加载图片
 * @param imageUrls 图片地址数组
 */
export function useImagePreloader(imageUrls: string[]) {
  useEffect(() => {
    preloadImages(imageUrls)
  }, [imageUrls])
}