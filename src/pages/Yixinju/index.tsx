import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { LazyImageWrapper } from '@/components/LazyImage'
import { useSeo } from '@/hooks/useSeo'

const Yixinju = () => {
  useSeo({
    title: '怡心居康养中心 - 悦心养老',
    description: '怡心居康养中心提供专业康养护理、营养膳食、运动指导等服务，打造健康、舒适、温馨的康养环境。',
    keywords: ['怡心居', '康养中心', '养老服务', '专业护理', '健康管理']
  })

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">怡心居康养中心</h1>
          <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            怡心居康养中心专注于为长者提供高品质的康养服务，结合传统养生理念与现代医疗技术，打造健康、舒适、温馨的康养环境
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">康养理念</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <p className="text-gray-600">以养为主，医养结合的健康管理模式</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <p className="text-gray-600">个性化康养方案，因人而异的健康指导</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <p className="text-gray-600">传统养生智慧与现代医学的完美结合</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <p className="text-gray-600">身心灵全面健康的康养服务体系</p>
              </div>
            </div>
          </div>
          <div>
            <LazyImageWrapper
              src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=现代化康养中心，温馨舒适的环境，传统中式装饰元素，绿植环绕，阳光充足，适老化设施&image_size=landscape_16_9"
              alt="怡心居康养中心"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
              width={1024}
              height={576}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card hover>
            <CardBody className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">养生</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">中医养生</h3>
              <p className="text-gray-600 text-sm">传统中医理论指导养生</p>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">理疗</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">康复理疗</h3>
              <p className="text-gray-600 text-sm">专业康复理疗服务</p>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">营养</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">营养膳食</h3>
              <p className="text-gray-600 text-sm">科学营养配餐服务</p>
            </CardBody>
          </Card>

          <Card hover>
            <CardBody className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">运动</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">运动健身</h3>
              <p className="text-gray-600 text-sm">适宜的运动健身指导</p>
            </CardBody>
          </Card>
        </div>

        <div className="bg-green-50 rounded-lg p-8 mb-16">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">特色服务</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">健康体检</h3>
                <p className="text-gray-600">定期健康体检，建立个人健康档案</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">健康咨询</h3>
                <p className="text-gray-600">专业医师提供健康咨询服务</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">康复训练</h3>
                <p className="text-gray-600">个性化康复训练方案制定</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">预约体验</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            欢迎预约体验怡心居康养中心的优质服务，我们将为您安排专业的康养咨询
          </p>
          <Button variant="primary" size="lg" className="elderly-button">
            立即预约
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Yixinju