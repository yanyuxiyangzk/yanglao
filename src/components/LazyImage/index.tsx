/**
 * 图片懒加载组件封装
 * - 使用 React.lazy + Suspense 提供占位加载体验
 * - 支持传入尺寸以减少布局位移（优化 CLS）
 * - 增加错误占位与 async 解码，提升稳定性与性能
 */
import { lazy, Suspense, useState } from 'react'

// 新增：现代格式 <source> 定义类型
type SourceDef = { srcSet: string; type?: string; media?: string }

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  decoding?: 'async' | 'auto' | 'sync'
  placeholderClassName?: string
  // 新增：模糊占位与响应式图片支持
  placeholderSrc?: string
  srcSet?: string
  sizes?: string
  sources?: SourceDef[]
  onLoad?: () => void
  onError?: () => void
}

const LazyImage = lazy(() => 
  Promise.resolve({
    default: ({ src, alt, className, width, height, loading, decoding = 'async', onLoad, onError, srcSet, sizes, sources }: LazyImageProps) => {
      // 新增：统一 img 属性并支持 srcSet/sizes
      const imgProps: any = {
        src,
        alt,
        className,
        width,
        height,
        loading,
        decoding,
        onLoad,
        onError,
        ...(srcSet ? { srcSet } : {}),
        ...(sizes ? { sizes } : {}),
      }
      // 新增：如提供 sources 或 srcSet，使用 <picture>
      if ((sources && sources.length > 0) || srcSet) {
        return (
          <picture>
            {sources?.map((s, i) => (
              <source key={i} srcSet={s.srcSet} type={s.type} media={s.media} />
            ))}
            <img {...imgProps} />
          </picture>
        )
      }
      return <img {...imgProps} />
    }
  })
)

export function LazyImageWrapper({ src, alt, className = '', width, height, loading = 'lazy', placeholderClassName, placeholderSrc, srcSet, sizes, sources, onLoad, onError }: LazyImageProps) {
  const [hasError, setHasError] = useState(false)
  // 新增：加载完成状态用于淡出占位
  const [hasLoaded, setHasLoaded] = useState(false)

  if (hasError) {
    return (
      <div className={`bg-gray-200 ${placeholderClassName || 'animate-pulse'} ${className}`} style={{ width, height }} aria-label={alt} />
    )
  }

  // 新增：如无占位图，保留原结构
  if (!placeholderSrc) {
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
          srcSet={srcSet}
          sizes={sizes}
          sources={sources}
          onLoad={() => onLoad?.()}
          onError={() => setHasError(true)}
        />
      </Suspense>
    )
  }

  // 新增：模糊占位 + 渐隐过渡
  return (
    <div className={`relative overflow-hidden`} style={{ width, height }} role="img" aria-label={alt}>
      <Suspense fallback={
        <div className={`bg-gray-200 ${placeholderClassName || 'animate-pulse'}`} style={{ width, height }} />
      }>
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover blur-sm scale-105 transition-opacity duration-300 ${hasLoaded ? 'opacity-0' : 'opacity-100'}`}
        />
        <LazyImage
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${className} ${hasLoaded ? 'opacity-100' : 'opacity-0'}`}
          width={width}
          height={height}
          loading={loading}
          decoding={'async'}
          srcSet={srcSet}
          sizes={sizes}
          sources={sources}
          onLoad={() => { setHasLoaded(true); onLoad?.() }}
          onError={() => { setHasError(true); onError?.() }}
        />
      </Suspense>
    </div>
  )
}
