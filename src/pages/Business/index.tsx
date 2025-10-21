import { Link } from 'react-router-dom'
import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { LazyImageWrapper } from '@/components/LazyImage'
import { servicesData } from '@/data/home'
import { Building, Users, Heart, Shield } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'

const Business = () => {
  useSeo({
    title: '业务板块 - 悦心养老',
    description: '泊心庭、怡心居、老年大学、专业咨询四大板块，提供多元化、专业化养老服务。',
    keywords: ['业务板块','泊心庭','怡心居','老年大学','专业咨询'],
    og: { type: 'website' },
    twitter: { card: 'summary_large_image' },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '业务板块',
      description: '泊心庭、怡心居、老年大学、专业咨询四大板块，提供多元化、专业化养老服务。',
      hasPart: servicesData.map(s => ({
        '@type': 'Service',
        name: s.title,
        description: s.description,
        image: s.image,
        url: (typeof window !== 'undefined' ? window.location.origin : '') + `/${s.id}`
      }))
    }
  })

  const businessFeatures = [
    {
      icon: <Building className="w-8 h-8 text-blue-600" />,
      title: '现代化设施',
      desc: '配备先进的养老设施和设备，为长者提供舒适的生活环境'
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: '专业团队',
      desc: '拥有经验丰富的护理团队，提供24小时专业护理服务'
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: '贴心服务',
      desc: '以爱心和耐心为每一位长者提供个性化的照护服务'
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      title: '安全保障',
      desc: '完善的安全管理体系，确保长者生活安全无忧'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">业务板块</h1>
          <p className="text-xl md:text-2xl opacity-90">多元化养老服务，满足不同需求</p>
        </div>
      </section>

      {/* Business Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">服务优势</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {businessFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesData.map((service) => (
              <Card key={service.id} hover className="h-full">
                <div className="relative h-64 overflow-hidden">
                  <LazyImageWrapper
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    width={600}
                    height={300}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white text-2xl font-bold">
                    {service.title}
                  </h3>
                </div>
                <CardBody>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to={`/${service.id}`}>
                    <Button variant="primary" className="w-full elderly-button">
                      了解详情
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
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">想了解更多？</h2>
            <p className="text-lg md:text-xl opacity-90 mb-8">欢迎预约参观我们的养老社区或联系专业顾问咨询</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="secondary" size="lg" className="elderly-button">预约参观</Button>
              </Link>
              <Link to="/consulting">
                <Button variant="outline" size="lg" className="elderly-button">专业咨询</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Business