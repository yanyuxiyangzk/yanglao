/**
 * 图片懒加载组件封装
 * - 使用 React.lazy + Suspense 提供占位加载体验
 * - 支持传入尺寸以减少布局位移（优化 CLS）
 * - 增加错误占位与 async 解码，提升稳定性与性能
 */
import { lazy, Suspense, useState } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  decoding?: 'async' | 'auto' | 'sync'
  placeholderClassName?: string
  onLoad?: () => void
  onError?: () => void
}

const LazyImage = lazy(() => 
  Promise.resolve({
    default: ({ src, alt, className, width, height, loading, decoding = 'async', onLoad, onError }: LazyImageProps) => (
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        onLoad={onLoad}
        onError={onError}
      />
    )
  })
)

export function LazyImageWrapper({ src, alt, className = '', width, height, loading = 'lazy', placeholderClassName }: LazyImageProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div className={`bg-gray-200 ${placeholderClassName || 'animate-pulse'} ${className}`} style={{ width, height }} aria-label={alt} />
    )
  }

  return (
    <Suspense fallback={
      <div className={`bg-gray-200 animate-pulse ${className}`} style={{ width, height }} />
    }>
      <LazyImage
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={loading}
        decoding={'async'}
        onError={() => setHasError(true)}
      />
    </Suspense>
  )
}