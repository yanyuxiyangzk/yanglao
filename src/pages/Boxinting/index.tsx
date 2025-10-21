import { useState, useEffect } from 'react'
import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { LazyImageWrapper } from '@/components/LazyImage'
import { Home, Heart, Users, Calendar, Phone, Mail, MapPin, Clock, Award, Star, Check } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'

interface Service {
  id: number
  name: string
  description: string
  icon: string
  image: string
  features: string[]
}

interface Facility {
  id: number
  name: string
  description: string
  image: string
  capacity: number
}

interface Review {
  id: number
  name: string
  rating: number
  comment: string
  date: string
  avatar: string
}

const Boxinting = () => {
  useSeo({
    title: '泊心庭养老社区 - 悦心养老',
    description: '泊心庭提供生活照料、医疗护理、康复理疗、文化娱乐等全方位养老服务，适老化设计舒适安心。',
    keywords: ['泊心庭','养老社区','生活照料','医疗护理','康复理疗','文化娱乐'],
    og: {
      type: 'website',
      title: '泊心庭养老社区 - 悦心养老',
      description: '全方位养老服务与适老化居住环境，欢迎了解。'
    },
    twitter: {
      card: 'summary',
      title: '泊心庭养老社区 - 悦心养老',
      description: '全方位养老服务与适老化居住环境，欢迎了解。'
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '泊心庭养老社区服务与设施',
      description: '包含生活照料、医疗护理、康复理疗、文化娱乐等服务，并提供多种房型设施信息',
      hasPart: [
        { '@type': 'Service', name: '生活照料服务', description: '24小时专业护理服务，贴心照料长者日常生活' },
        { '@type': 'Service', name: '医疗护理服务', description: '专业医疗团队，提供全方位健康管理和医疗服务' },
        { '@type': 'Service', name: '康复理疗服务', description: '个性化康复方案，帮助长者恢复和保持身体功能' },
        { '@type': 'Service', name: '文化娱乐服务', description: '丰富多彩的文化活动，充实长者的精神生活' },
        { '@type': 'Residence', name: '单人间', description: '温馨舒适的单人居住空间，配备独立卫浴', occupancy: 45 },
        { '@type': 'Residence', name: '双人间', description: '宽敞明亮的双人居住空间，适合伴侣或朋友同住', occupancy: 30 },
        { '@type': 'Residence', name: '豪华套房', description: '高端豪华的居住套房，配备客厅和独立阳台', occupancy: 15 }
      ],
      offers: {
        '@type': 'Offer',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock'
      }
    }
  })

  const [showReservation, setShowReservation] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const services: Service[] = [
    {
      id: 1,
      name: '生活照料服务',
      description: '24小时专业护理服务，贴心照料长者日常生活',
      icon: 'Heart',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20care%20service%2C%20professional%20nursing%2C%20daily%20life%20assistance%2C%20caring%20staff%2C%20comfortable%20environment%2C%20warm%20atmosphere&image_size=landscape_4_3',
      features: ['24小时护理', '个性化照料', '营养膳食', '起居协助']
    },
    {
      id: 2,
      name: '医疗护理服务',
      description: '专业医疗团队，提供全方位健康管理和医疗服务',
      icon: 'Award',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Medical%20care%20facility%2C%20professional%20medical%20team%2C%20health%20management%2C%20elderly%20healthcare%2C%20modern%20medical%20equipment%2C%20caring%20service&image_size=landscape_4_3',
      features: ['专业医护', '健康监测', '慢病管理', '紧急救助']
    },
    {
      id: 3,
      name: '康复理疗服务',
      description: '个性化康复方案，帮助长者恢复和保持身体功能',
      icon: 'Users',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Rehabilitation%20therapy%2C%20physical%20therapy%2C%20professional%20equipment%2C%20personalized%20treatment%2C%20caring%20therapist%2C%20healing%20environment&image_size=landscape_4_3',
      features: ['物理治疗', '作业治疗', '中医理疗', '运动康复']
    },
    {
      id: 4,
      name: '文化娱乐服务',
      description: '丰富多彩的文化活动，充实长者的精神生活',
      icon: 'Calendar',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20entertainment%20activities%2C%20cultural%20programs%2C%20social%20gathering%2C%20happy%20atmosphere%2C%20group%20activities%2C%20colorful%20events&image_size=landscape_4_3',
      features: ['兴趣小组', '节庆活动', '文艺表演', '社交聚会']
    }
  ]

  const facilities: Facility[] = [
    {
      id: 1,
      name: '单人间',
      description: '温馨舒适的单人居住空间，配备独立卫浴',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20care%20room%2C%20single%20room%2C%20comfortable%20bed%2C%20private%20bathroom%2C%20warm%20lighting%2C%20home-like%20atmosphere&image_size=landscape_4_3',
      capacity: 45
    },
    {
      id: 2,
      name: '双人间',
      description: '宽敞明亮的双人居住空间，适合伴侣或朋友同住',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20care%20double%20room%2C%20two%20beds%2C%20spacious%20layout%2C%20comfortable%20furniture%2C%20pleasant%20atmosphere%2C%20shared%20space&image_size=landscape_4_3',
      capacity: 30
    },
    {
      id: 3,
      name: '豪华套房',
      description: '高端豪华的居住套房，配备客厅和独立阳台',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20elderly%20care%20suite%2C%20elegant%20living%20room%2C%20private%20balcony%2C%20premium%20furnishings%2C%20spacious%20layout%2C%20luxury%20amenities&image_size=landscape_4_3',
      capacity: 15
    }
  ]

  const reviews: Review[] = [
    {
      id: 1,
      name: '张奶奶',
      rating: 5,
      comment: '在这里生活很安心，护理人员很专业，也很贴心，就像在家一样温暖。',
      date: '2024-01-15',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20woman%20portrait%2C%20kind%20smile%2C%20warm%20expression%2C%20professional%20portrait%2C%20caring%20atmosphere%2C%20comfortable%20setting&image_size=square'
    },
    {
      id: 2,
      name: '李爷爷',
      rating: 5,
      comment: '医疗护理很到位，医生护士都很负责任，让我和家人都很放心。',
      date: '2024-01-12',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20man%20portrait%2C%20satisfied%20expression%2C%20professional%20portrait%2C%20trustworthy%20appearance%2C%20caring%20environment%2C%20comfortable%20setting&image_size=square'
    },
    {
      id: 3,
      name: '王阿姨',
      rating: 5,
      comment: '活动很丰富，每天都很充实，结交了很多新朋友，生活变得更有意义了。',
      date: '2024-01-10',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20woman%20portrait%2C%20happy%20smile%2C%20social%20personality%2C%20professional%20portrait%2C%20friendly%20atmosphere%2C%20comfortable%20setting&image_size=square'
    }
  ]

  const handleServiceClick = (service: Service) => {
    setSelectedService(service)
  }

  const handleReservation = () => {
    setShowReservation(true)
  }

  const closeModal = () => {
    setSelectedService(null)
    setShowReservation(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showReservation || selectedService) {
          e.preventDefault()
          closeModal()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showReservation, selectedService])

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      Home: <Home className="w-8 h-8" />,
      Heart: <Heart className="w-8 h-8" />,
      Users: <Users className="w-8 h-8" />,
      Calendar: <Calendar className="w-8 h-8" />,
      Award: <Award className="w-8 h-8" />,
      Clock: <Clock className="w-8 h-8" />
    }
    return iconMap[iconName] || <Home className="w-8 h-8" />
  }

  return (
    <div className="min-h-screen py-16 bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center mb-16">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">泊心庭养老社区</h1>
          <p className="text-xl opacity-90">温馨如家，专业照护，品质生活</p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Community Introduction */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">社区介绍</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              泊心庭养老社区是一个融合生活照料、医疗护理、康复理疗、文化娱乐于一体的综合性养老社区
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <LazyImageWrapper
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=现代化养老社区建筑，优美的绿化环境，完善的生活设施，温馨和谐氛围，适老化设计&image_size=landscape_16_9"
                alt="泊心庭养老社区"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
                sizes="(max-width: 768px) 100vw, 1024px"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">社区特色</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">专业的生活照料服务，24小时贴心护理</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">完善的医疗护理体系，健康保障无忧</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">丰富的文化娱乐活动，精神生活充实</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <p className="text-gray-600">优美的居住环境，适老化设计贴心</p>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-sm text-gray-600">专业护理人员</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-green-600 mb-2">90+</div>
              <div className="text-sm text-gray-600">房间数量</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-sm text-gray-600">服务长者</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl font-bold text-orange-600 mb-2">99%</div>
              <div className="text-sm text-gray-600">满意度</div>
            </div>
          </div>
        </section>

        {/* Service Introduction */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">专业服务</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              提供全方位的专业服务，满足长者不同层次的需求
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {services.map((service) => (
              <Card key={service.id} hover className="cursor-pointer group" onClick={() => handleServiceClick(service)}>
                <CardBody className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                    {getIconComponent(service.icon)}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Living Facilities */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">居住环境</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              舒适的居住环境，完善的配套设施，让长者享受品质生活
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((facility) => (
              <Card key={facility.id} hover>
                <CardBody className="p-0">
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <LazyImageWrapper
                      src={facility.image}
                      alt={facility.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{facility.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{facility.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-blue-600 font-medium">
                        可入住 {facility.capacity} 间
                      </span>
                      <Button variant="outline" size="sm" className="elderly-button">
                        了解详情
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">长者评价</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              听听长者们的真实感受，了解他们的居住体验
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <Card key={review.id} hover>
                <CardBody>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                      <LazyImageWrapper
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-8 text-center text-white">
            <h2 className="text-2xl font-semibold mb-4">预约参观泊心庭</h2>
            <p className="mb-6 max-w-2xl mx-auto">
              欢迎预约参观泊心庭养老社区，我们将为您安排专业的接待服务，让您亲身体验我们的专业服务
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={handleReservation}
                className="elderly-button"
              >
                立即预约
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-white border-white hover:bg-white hover:text-blue-600 elderly-button"
              >
                电话咨询
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">联系我们</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">咨询电话</h3>
                <p className="text-gray-600 mb-2">400-123-4567</p>
                <p className="text-sm text-gray-500">周一至周日 8:00-18:00</p>
              </CardBody>
            </Card>
            
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items中心 justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">邮箱地址</h3>
                <p className="text-gray-600 mb-2">boxinting@yuexin.com</p>
                <p className="text-sm text-gray-500">我们会在24小时内回复</p>
              </CardBody>
            </Card>
            
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg紫-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">社区地址</h3>
                <p className="text-gray-600 mb-2">北京市朝阳区xxx路xxx号</p>
                <p className="text-sm text-gray-500">欢迎预约参观</p>
              </CardBody>
            </Card>
          </div>
        </section>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 id="service-modal-title" className="text-2xl font-bold text-gray-800">{selectedService.name}</h2>
                <button 
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                  aria-label="关闭服务详情"
                >
                  ×
                </button>
              </div>
              
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <LazyImageWrapper
                  src={selectedService.image}
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="space-y-4 mb-6">
                <p className="text-gray-600">{selectedService.description}</p>
                
                <div>
                  <strong className="block mb-2">服务特色：</strong>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedService.features.map((feature) => (
                      <div key={feature} className="flex items-center">
                        <Check className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  variant="primary" 
                  className="flex-1 elderly-button"
                  onClick={() => {
                    closeModal()
                    handleReservation()
                  }}
                >
                  预约参观
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 elderly-button"
                  onClick={closeModal}
                >
                  稍后再看
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Modal */}
      {showReservation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" role="dialog" aria-modal="true" aria-labelledby="reservation-modal-title">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-6">
              <h2 id="reservation-modal-title" className="text-xl font-bold text-gray-800">预约参观</h2>
              <button 
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-2xl"
                aria-label="关闭预约弹窗"
              >
                ×
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                  placeholder="请输入您的姓名"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">联系电话</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                  placeholder="请输入您的联系电话"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">预约时间</label>
                <input 
                  type="datetime-local" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">参观人数</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input">
                  <option value="1">1人</option>
                  <option value="2">2人</option>
                  <option value="3">3人</option>
                  <option value="4">4人</option>
                  <option value="5+">5人以上</option>
                </select>
              </div>
              
              <div className="flex gap-4 pt-4">
                <Button type="submit" variant="primary" className="flex-1 elderly-button">
                  提交预约
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 elderly-button"
                  onClick={closeModal}
                >
                  取消
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Boxinting