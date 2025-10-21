import { Card, CardBody } from '@/components/ui/Card'
import { Form, Input, Textarea } from '@/components/ui/Form'
import Button from '@/components/ui/Button'
import { Phone, Mail, MapPin, Clock, MessageCircle, Star, User, PhoneCall } from 'lucide-react'
import { useState } from 'react'
import useSeo from '@/hooks/useSeo'

const Contact = () => {
  useSeo({
    title: '联系我们 - 快速咨询与在线预约',
    description: '提供电话、微信、预约参观等多种联系渠道，并支持在线预约，24小时客服响应。',
    keywords: ['联系我们','电话咨询','在线预约','微信咨询','悦心养老'],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '悦心养老',
        url: typeof window !== 'undefined' ? window.location.origin : ''
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: '联系我们',
        url: typeof window !== 'undefined' ? window.location.href : '',
        mainEntity: {
          '@type': 'Organization',
          name: '悦心养老服务集团',
          telephone: '400-123-4567'
        }
      }
    ]
  })

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const serviceTypes = [
    '泊心庭养老社区',
    '怡心居康养中心', 
    '老年大学',
    '专业咨询',
    '其他服务'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 模拟表单提交
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitMessage('预约提交成功！我们的客服人员将在24小时内与您联系。')
      setFormData({ name: '', phone: '', email: '', serviceType: '', message: '' })
      
      // 3秒后清除消息
      setTimeout(() => setSubmitMessage(''), 3000)
    }, 2000)
  }

  const handleQuickConsultation = () => {
    window.location.href = 'tel:400-123-4567'
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-80 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">联系我们</h1>
          <p className="text-xl md:text-2xl opacity-90">专业咨询，贴心服务</p>
        </div>
      </section>

      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Quick Contact */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">快速联系</h2>
              <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                多种联系方式，随时为您提供专业的养老服务咨询
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card hover className="text-center">
                <CardBody>
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PhoneCall className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">电话咨询</h3>
                  <p className="text-gray-600 mb-4">400-123-4567</p>
                  <Button variant="primary" onClick={handleQuickConsultation} className="elderly-button">
                    立即拨打
                  </Button>
                </CardBody>
              </Card>
              
              <Card hover className="text-center">
                <CardBody>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">微信咨询</h3>
                  <p className="text-gray-600 mb-4">扫码添加客服微信</p>
                  <Button variant="outline" className="elderly-button">
                    获取微信
                  </Button>
                </CardBody>
              </Card>
              
              <Card hover className="text-center">
                <CardBody>
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">预约参观</h3>
                  <p className="text-gray-600 mb-4">实地了解我们的服务</p>
                  <Button variant="outline" className="elderly-button">
                    预约参观
                  </Button>
                </CardBody>
              </Card>
            </div>
          </section>

          {/* Contact Information and Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <Card>
                <CardBody>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">联系信息</h2>
                  
                  <div className="space-y-6 mb-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">客服热线</h3>
                        <p className="text-gray-600">400-123-4567</p>
                        <p className="text-sm text-gray-500">24小时全天候服务</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">邮箱地址</h3>
                        <p className="text-gray-600">info@yuexin.com</p>
                        <p className="text-sm text-gray-500">我们会在24小时内回复</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">公司地址</h3>
                        <p className="text-gray-600">北京市朝阳区xxx路xxx号</p>
                        <p className="text-sm text-gray-500">欢迎预约参观</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">服务时间</h3>
                        <p className="text-gray-600">周一至周日 9:00-18:00</p>
                        <p className="text-sm text-gray-500">节假日正常服务</p>
                      </div>
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">位置地图</h4>
                    <p className="text-gray-600">地图加载中...</p>
                    <p className="text-sm text-gray-500 mt-2">点击查看详细位置</p>
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardBody>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">在线预约</h2>
                  
                  {submitMessage && (
                    <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                      {submitMessage}
                    </div>
                  )}
                  
                  <Form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <User className="w-4 h-4 inline mr-1" />
                          姓名 *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="请输入您的姓名"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <PhoneCall className="w-4 h-4 inline mr-1" />
                          联系电话 *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="请输入您的联系电话"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                        />
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-1" />
                        邮箱地址
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="请输入您的邮箱地址（选填）"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px]"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        服务类型
                      </label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
                      >
                        <option value="">请选择服务类型</option>
                        {serviceTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <MessageCircle className="w-4 h-4 inline mr-1" />
                        留言内容
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="请详细描述您的需求，我们的专业顾问将为您提供个性化服务方案..."
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] elderly-input"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      variant="primary" 
                      className="w-full elderly-button"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? '提交中...' : '提交预约'}
                    </Button>
                  </Form>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact