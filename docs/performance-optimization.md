# 性能优化配置

## 图片优化
- 使用 LazyImageWrapper 组件实现图片懒加载
- 支持不同尺寸的图片加载优化
- 提供加载占位符和错误处理

## 代码分割
- Vite 配置中启用了 manualChunks 进行代码分割
- 将 React 生态、UI 组件和工具函数分别打包
- 减少初始加载时间

## 构建优化
- 设置 chunkSizeWarningLimit 为 1000KB
- 启用 hidden sourcemap 用于调试
- 优化打包输出结构

## 使用说明

### 图片懒加载
```tsx
import { LazyImageWrapper } from '@/components/LazyImage'

// 基础用法
<LazyImageWrapper
  src="/images/sample.jpg"
  alt="示例图片"
  className="w-full h-48 object-cover"
  width={400}
  height={200}
/>

// 增强用法：现代格式 + 响应式资源 + 模糊占位
<LazyImageWrapper
  src="/images/sample.jpg"
  alt="示例图片"
  className="w-full h-48 object-cover"
  width={800}
  height={600}
  sources={[
    { srcSet: "/images/sample.avif 1x, /images/sample@2x.avif 2x", type: "image/avif" },
    { srcSet: "/images/sample.webp 1x, /images/sample@2x.webp 2x", type: "image/webp" }
  ]}
  srcSet="/images/sample.jpg 1x, /images/sample@2x.jpg 2x"
  sizes="(max-width: 768px) 100vw, 800px"
  placeholderSrc="/images/sample-blur.jpg"
/>
```

### 图片预加载
```tsx
import { useImagePreloader } from '@/utils/imageOptimization'

// 在组件中预加载图片
const imageUrls = ['url1', 'url2', 'url3']
useImagePreloader(imageUrls)
```

### 优化图片URL
```tsx
import { getOptimizedImageUrl } from '@/utils/imageOptimization'

// 获取优化后的图片URL
const optimizedUrl = getOptimizedImageUrl(originalUrl, 'medium')
```