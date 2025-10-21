import { MenuItem } from '@/types'

export const mainMenu: MenuItem[] = [
  {
    id: 'home',
    name: '首页',
    path: '/'
  },
  {
    id: 'business',
    name: '业务板块',
    path: '/business',
    children: [
      {
        id: 'boxinting',
        name: '泊心庭',
        path: '/boxinting'
      },
      {
        id: 'yinxinju',
        name: '怡心居',
        path: '/yinxinju'
      },
      {
        id: 'elderly-university',
        name: '老年大学',
        path: '/elderly-university'
      },
      {
        id: 'professional-consulting',
        name: '专业咨询',
        path: '/professional-consulting'
      }
    ]
  },
  {
    id: 'about',
    name: '关于我们',
    path: '/about'
  },
  {
    id: 'news',
    name: '新闻资讯',
    path: '/news'
  },
  {
    id: 'contact',
    name: '联系我们',
    path: '/contact'
  }
]

export const sidebarFeatures = [
  {
    id: 'wechat',
    name: '微信咨询',
    icon: 'wechat',
    type: 'qr'
  },
  {
    id: 'ai-service',
    name: 'AI客服',
    icon: 'robot',
    type: 'chat'
  },
  {
    id: 'phone',
    name: '电话咨询',
    icon: 'phone',
    type: 'phone'
  },
  {
    id: 'back-to-top',
    name: '返回顶部',
    icon: 'arrow-up',
    type: 'scroll'
  }
]