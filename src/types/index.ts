// 导航菜单类型
export interface MenuItem {
  id: string
  name: string
  path: string
  children?: MenuItem[]
}

// 轮播图类型
export interface CarouselItem {
  id: string
  title: string
  description: string
  image: string
  link?: string
}

// 服务卡片类型
export interface ServiceCard {
  id: string
  title: string
  description: string
  image: string
  features: string[]
}

// 新闻类型
export interface NewsItem {
  id: string
  title: string
  summary: string
  content: string
  image: string
  publishDate: string
  category: string
}

// 团队成员类型
export interface TeamMember {
  id: string
  name: string
  position: string
  experience: string
  photo: string
  specialties: string[]
}

// 课程类型
export interface Course {
  id: string
  name: string
  description: string
  schedule: string
  teacher: string
  image: string
}

// 咨询类型
export interface ConsultingService {
  id: string
  title: string
  description: string
  features: string[]
  image: string
}

// 预约表单类型
export interface AppointmentForm {
  name: string
  phone: string
  email: string
  serviceType: string
  preferredDate: string
  preferredTime: string
  notes: string
}