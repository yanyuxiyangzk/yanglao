import { Link } from 'react-router-dom'
import { Heart, Users, Shield, Star, Phone, ChevronRight } from 'lucide-react'
import Carousel from '@/components/ui/Carousel'
import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { LazyImageWrapper } from '@/components/LazyImage'
import { carouselData, servicesData, companyInfo } from '@/data/home'
import useSeo from '@/hooks/useSeo'

const Home = () => {
  useSeo({
    title: '悦心养老 - 首页',
    description: '悦心养老提供泊心庭、怡心居、老年大学、专业咨询等全面养老服务，专业团队与适老化设计，守护长者幸福晚年。',
    keywords: ['养老服务','泊心庭','怡心居','老年大学','专业咨询','康养','新闻资讯'],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '悦心养老',
        url: typeof window !== 'undefined' ? window.location.origin : ''
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '悦心养老',
        url: typeof window !== 'undefined' ? window.location.origin : ''
      }
    ]
  })
  return (
    <div className="min-h-screen">
      <h1 className="sr-only">悦心养老 - 首页</h1>
      {/* Hero Carousel */}
      <section className="relative">
        <Carousel items={carouselData} />
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              关于{companyInfo.name}
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {companyInfo.description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyInfo.features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {index === 0 && <Heart className="w-8 h-8 text-blue-600" />}
                  {index === 1 && <Users className="w-8 h-8 text-blue-600" />}
                  {index === 2 && <Shield className="w-8 h-8 text-blue-600" />}
                  {index === 3 && <Star className="w-8 h-8 text-blue-600" />}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              我们的服务
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              为长者提供全方位、多层次的养老服务，让每一位长者都能享受幸福的晚年生活
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service) => (
              <Card key={service.id} hover className="h-full">
                <div className="relative h-48 overflow-hidden">
                  <LazyImageWrapper
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    width={400}
                    height={200}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white text-xl font-bold">
                    {service.title}
                  </h3>
                </div>
                <CardBody>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to={`/${service.id}`}>
                    <Button variant="primary" className="w-full elderly-button">
                      了解详情
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            为您的家人选择最好的养老服务
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            专业的护理团队，先进的设施设备，完善的服务体系，让长者享受幸福的晚年生活
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:400-123-4567">
              <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100 elderly-button">
                <Phone className="w-5 h-5 mr-2" />
                立即咨询：400-123-4567
              </Button>
            </a>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 elderly-button">
                预约参观
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              为什么选择我们
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">专业护理</h3>
              <p className="text-gray-600 leading-relaxed">
                拥有专业的护理团队，提供24小时全天候护理服务，确保长者的身心健康
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">温馨环境</h3>
              <p className="text-gray-600 leading-relaxed">
                营造温馨舒适的生活环境，让长者感受到家的温暖，享受高品质的晚年生活
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">安全保障</h3>
              <p className="text-gray-600 leading-relaxed">
                完善的安全管理体系，先进的设施设备，为长者提供全方位的安全保障
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home