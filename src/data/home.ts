import { CarouselItem, ServiceCard } from '@/types'

export const carouselData: CarouselItem[] = [
  {
    id: '1',
    title: '专业养老服务',
    description: '为长者提供全方位、高品质的养老服务，让每一位长者都能享受幸福的晚年生活',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=温馨舒适的养老院环境，现代化设施，专业护理人员，温暖色调，适老化设计&image_size=landscape_16_9'
  },
  {
    id: '2',
    title: '泊心庭养老社区',
    description: '融合生活照料、医疗护理、康复理疗、文化娱乐于一体的综合性养老社区',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=现代化养老社区建筑，绿化环境，休闲设施，老年人活动场景，温馨和谐&image_size=landscape_16_9'
  },
  {
    id: '3',
    title: '怡心居康养中心',
    description: '专业的康养护理服务，个性化的健康管理，让长者身心健康、生活愉悦',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=康养中心室内环境，康复设备，专业护理，温馨舒适，现代简约风格&image_size=landscape_16_9'
  }
]

export const servicesData: ServiceCard[] = [
  {
    id: 'boxinting',
    title: '泊心庭',
    description: '综合性养老社区，提供全方位的生活照料和医疗服务',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=养老社区外观，现代化建筑，绿化环境，温馨家园感&image_size=square',
    features: ['生活照料', '医疗护理', '康复理疗', '文化娱乐']
  },
  {
    id: 'yinxinju',
    title: '怡心居',
    description: '专业康养护理中心，注重身心健康和生活品质提升',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=康养中心室内，温馨环境，专业护理设施，舒适居住空间&image_size=square',
    features: ['专业护理', '健康管理', '营养配餐', '心理关怀']
  },
  {
    id: 'elderly-university',
    title: '老年大学',
    description: '丰富老年人的精神文化生活，提供多样化的学习机会',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=老年人学习场景，教室环境，互动教学，温馨氛围&image_size=square',
    features: ['课程丰富', '师资专业', '互动学习', '社交活动']
  },
  {
    id: 'professional-consulting',
    title: '专业咨询',
    description: '提供专业的养老咨询和心理健康服务',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=专业咨询场景，温馨谈话环境，心理咨询师，舒适空间&image_size=square',
    features: ['专业咨询', '心理支持', '养老规划', '健康指导']
  }
]

export const companyInfo = {
  name: '悦心养老服务集团',
  description: '致力于为长者提供全方位、高品质的养老服务，让每一位长者都能享受幸福的晚年生活。我们拥有专业的服务团队，先进的设施设备，完善的服务体系，为长者创造安全、舒适、温馨的生活环境。',
  features: [
    '专业护理团队',
    '先进设施设备',
    '完善服务体系',
    '温馨生活环境'
  ]
}