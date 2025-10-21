import { useState, useEffect } from 'react'

export interface Service {
  id: string
  title: string
  description: string
  image: string
  features: string[]
  price: string
}

export interface News {
  id: string
  title: string
  summary: string
  content: string
  image: string
  date: string
  category: string
}

export interface Testimonial {
  id: string
  name: string
  age: number
  service: string
  rating: number
  comment: string
  image: string
  date: string
}

export interface DataState<T> {
  data: T[]
  loading: boolean
  error: string | null
}

export function useDataLoader<T>(dataFile: string): DataState<T> {
  const [state, setState] = useState<DataState<T>>({
    data: [],
    loading: true,
    error: null
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }))
        
        const response = await import(`../data/${dataFile}.json`)
        
        setState({
          data: response.default || response,
          loading: false,
          error: null
        })
      } catch (error) {
        console.error(`Failed to load data from ${dataFile}.json:`, error)
        setState({
          data: [],
          loading: false,
          error: `加载数据失败: ${error instanceof Error ? error.message : '未知错误'}`
        })
      }
    }

    loadData()
  }, [dataFile])

  return state
}

export function useServices() {
  return useDataLoader<Service>('services')
}

export function useNews() {
  return useDataLoader<News>('news')
}

export function useTestimonials() {
  return useDataLoader<Testimonial>('testimonials')
}