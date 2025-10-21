import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Form, Input, Textarea, Select } from '@/components/ui/Form'
import { useState } from 'react'
import useSeo from '@/hooks/useSeo'
import { siteSeo } from '@/config/seo'

const Consulting = () => {
  useSeo({
    title: '专业咨询服务 - 养老规划与健康管理',
    description: '提供养老规划、健康管理、心理关怀、法律事务等专业咨询服务，支持在线预约与个性化方案。',
    keywords: ['养老咨询','健康管理','心理关怀','法律咨询','养老规划','在线预约'],
    og: {
      type: 'website',
      title: '专业咨询服务 - 养老规划与健康管理',
      description: '提供养老规划、健康管理、心理关怀、法律事务等专业咨询服务，支持在线预约与个性化方案。',
      image: `${siteSeo.baseUrl}/images/og-consulting.jpg`
    },
    twitter: {
      card: 'summary_large_image',
      title: '专业咨询服务 - 养老规划与健康管理',
      description: '提供养老规划、健康管理、心理关怀、法律事务等专业咨询服务，支持在线预约与个性化方案。',
      image: `${siteSeo.baseUrl}/images/og-consulting.jpg`
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '专业咨询服务',
      description: '养老规划、健康管理、心理关怀、法律事务等专业咨询服务集合',
      url: `${siteSeo.baseUrl}/consulting`,
      hasPart: [
        { '@type': 'Service', name: '养老规划咨询', description: '提供个性化养老规划建议与方案', areaServed: '中国', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Service', name: '健康管理咨询', description: '专业健康评估与管理建议', areaServed: '中国', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Service', name: '心理关怀咨询', description: '提供心理疏导与情绪支持服务', areaServed: '中国', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Service', name: '法律事务咨询', description: '养老相关法律法规与权益保障咨询', areaServed: '中国', provider: { '@type': 'Organization', name: siteSeo.siteName } }
      ],
      mainEntity: {
        '@type': 'FAQPage',
        name: '咨询常见问题',
        mainEntity: [
          {
            '@type': 'Question',
            name: '如何预约咨询？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '填写在线表单并提交，我们会尽快联系安排。'
            }
          },
          {
            '@type': 'Question',
            name: '是否提供个性化方案？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '我们会根据您的需求提供个性化的咨询与方案。'
            }
          }
        ]
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'CNY',
        availability: 'https://schema.org/InStock',
        url: `${siteSeo.baseUrl}/consulting`
      }
    }
  })

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    consultingType: '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入联系电话'
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入正确的手机号码'
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入正确的邮箱地址'
    }
    
    if (!formData.consultingType) {
      newErrors.consultingType = '请选择咨询类型'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = '请输入咨询内容'
    } else if (formData.message.length < 10) {
      newErrors.message = '咨询内容至少需要10个字符'
    }
    
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    setErrors({})
    setIsSubmitting(true)
    setSubmitMessage('')
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log('咨询表单提交:', formData)
      setSubmitMessage('咨询信息已成功提交！我们会尽快与您联系。')
      setFormData({
        name: '',
        phone: '',
        email: '',
        consultingType: '',
        message: ''
      })
    } catch (error) {
      setSubmitMessage('提交失败，请稍后重试。')
      console.error('表单提交错误:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const services = [
    {
      id: 1,
      name: '养老规划咨询',
      description: '为长者提供个性化的养老规划方案，包括生活照料、医疗护理、财务规划等全方位建议',
      icon: '📋',
      features: ['生活照料规划', '医疗护理方案', '财务规划建议', '法律事务咨询']
    },
    {
      id: 2,
      name: '健康管理咨询',
      description: '专业医师团队提供健康管理咨询，制定个性化的健康维护方案',
      icon: '💊',
      features: ['健康体检评估', '慢病管理指导', '营养膳食建议', '运动康复方案']
    },
    {
      id: 3,
      name: '心理关怀咨询',
      description: '专业心理咨询师提供心理关怀服务，关注长者心理健康',
      icon: '💚',
      features: ['心理健康评估', '情绪疏导服务', '认知功能训练', '社交活动指导']
    },
    {
      id: 4,
      name: '法律事务咨询',
      description: '专业律师团队提供法律事务咨询，保障长者合法权益',
      icon: '⚖️',
      features: ['遗嘱继承咨询', '财产规划建议', '权益保护指导', '法律风险防范']
    }
  ]

  const consultants = [
    {
      id: 1,
      name: '张医生',
      title: '主任医师',
      specialty: '老年医学',
      experience: '30年临床经验',
      description: '擅长老年慢病管理、健康评估、康复指导'
    },
    {
      id: 2,
      name: '李律师',
      title: '高级律师',
      specialty: '老年法律事务',
      experience: '20年执业经验',
      description: '专注于老年人权益保护、财产规划、继承法律事务'
    },
    {
      id: 3,
      name: '王老师',
      title: '心理咨询师',
      specialty: '老年心理健康',
      experience: '15年咨询经验',
      description: '专业从事老年人心理健康评估、情绪疏导、认知训练'
    },
    {
      id: 4,
      name: '陈规划师',
      title: '高级规划师',
      specialty: '养老规划',
      experience: '12年规划经验',
      description: '专业的养老规划咨询，生活服务方案设计'
    }
  ]

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">专业咨询服务</h1>
          <div className="w-24 h-1 bg-indigo-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            我们的专业咨询团队为您提供全方位的养老服务咨询，包括养老规划、健康管理、心理关怀、法律事务等专业服务
          </p>
        </div>

        {/* Service Scope */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">服务范围</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Card key={service.id} hover>
                <CardBody>
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{service.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.name}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <div className="space-y-1">
                        {service.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Consultant Team */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">咨询师团队</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultants.map((consultant) => (
              <Card key={consultant.id} hover>
                <CardBody className="text-center">
                  <div className="w-20 h-20 bg-indigo-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-indigo-600">{consultant.name[0]}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">{consultant.name}</h3>
                  <p className="text-indigo-600 font-medium mb-1">{consultant.title}</p>
                  <p className="text-sm text-gray-500 mb-2">{consultant.specialty}</p>
                  <p className="text-sm text-gray-500 mb-3">{consultant.experience}</p>
                  <p className="text-sm text-gray-600">{consultant.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>

        {/* Consultation Form */}
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardBody>
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">在线咨询预约</h2>
              <Form onSubmit={handleSubmit}>
                {submitMessage && (
                  <div className={`p-4 rounded-lg mb-6 text-center ${
                    submitMessage.includes('成功') 
                      ? 'bg-green-100 text-green-700 border border-green-200' 
                      : 'bg-red-100 text-red-700 border border-red-200'
                  }`}>
                    {submitMessage}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="姓名"
                    name="name"
                    required
                    placeholder="请输入您的姓名"
                    value={formData.name}
                    onChange={handleInputChange}
                    error={errors.name}
                    className="elderly-input"
                  />
                  <Input
                    label="联系电话"
                    name="phone"
                    type="tel"
                    required
                    placeholder="请输入您的联系电话"
                    value={formData.phone}
                    onChange={handleInputChange}
                    error={errors.phone}
                    className="elderly-input"
                  />
                </div>
                <Input
                  label="邮箱地址"
                  name="email"
                  type="email"
                  placeholder="请输入您的邮箱地址"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  className="elderly-input"
                />
                <Select
                  label="咨询类型"
                  name="consultingType"
                  required
                  options={[
                    { value: '', label: '请选择咨询类型' },
                    { value: '养老规划', label: '养老规划咨询' },
                    { value: '健康管理', label: '健康管理咨询' },
                    { value: '心理关怀', label: '心理关怀咨询' },
                    { value: '法律事务', label: '法律事务咨询' }
                  ]}
                  value={formData.consultingType}
                  onChange={handleInputChange}
                  error={errors.consultingType}
                  className="elderly-input"
                />
                <Textarea
                  label="咨询内容"
                  name="message"
                  placeholder="请详细描述您的咨询需求..."
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  error={errors.message}
                  className="elderly-input"
                />
                <div className="flex justify-center">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg"
                    isLoading={isSubmitting}
                    disabled={isSubmitting}
                    className="elderly-button"
                  >
                    {isSubmitting ? '提交中...' : '提交咨询'}
                  </Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Consulting