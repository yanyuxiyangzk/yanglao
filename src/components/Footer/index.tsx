import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Company Info */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">悦</span>
              </div>
              <h3 className="text-lg lg:text-xl font-bold">悦心养老服务集团</h3>
            </div>
            <p className="text-gray-300 text-sm lg:text-base leading-relaxed">
              致力于为长者提供全方位、高品质的养老服务，让每一位长者都能享受幸福的晚年生活。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg lg:text-xl font-semibold">快速导航</h4>
            <ul className="space-y-2 text-sm lg:text-base">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">首页</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">关于我们</a></li>
              <li><a href="/business" className="text-gray-300 hover:text-white transition-colors">业务板块</a></li>
              <li><a href="/news" className="text-gray-300 hover:text-white transition-colors">新闻资讯</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg lg:text-xl font-semibold">服务项目</h4>
            <ul className="space-y-2 text-sm lg:text-base">
              <li><a href="/boxinting" className="text-gray-300 hover:text-white transition-colors">泊心庭养老社区</a></li>
              <li><a href="/yinxinju" className="text-gray-300 hover:text-white transition-colors">怡心居康养中心</a></li>
              <li><a href="/elderly-university" className="text-gray-300 hover:text-white transition-colors">老年大学</a></li>
              <li><a href="/professional-consulting" className="text-gray-300 hover:text-white transition-colors">专业咨询</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h4 className="text-lg lg:text-xl font-semibold">联系方式</h4>
            <div className="space-y-3 text-sm lg:text-base">
              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 text-blue-400" />
                <div>
                  <p className="text-gray-300">客服热线</p>
                  <p className="text-white font-medium">400-123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 text-blue-400" />
                <div>
                  <p className="text-gray-300">邮箱地址</p>
                  <p className="text-white font-medium">info@yuexin.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 text-blue-400" />
                <div>
                  <p className="text-gray-300">公司地址</p>
                  <p className="text-white font-medium">北京市朝阳区xxx路xxx号</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 lg:w-5 lg:h-5 mt-0.5 text-blue-400" />
                <div>
                  <p className="text-gray-300">服务时间</p>
                  <p className="text-white font-medium">24小时全天候服务</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm lg:text-base text-gray-400">
              <p>&copy; 2024 悦心养老服务集团. 保留所有权利.</p>
            </div>
            <div className="flex space-x-4 lg:space-x-6 text-sm lg:text-base text-gray-400">
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">服务条款</a>
              <a href="#" className="hover:text-white transition-colors">网站地图</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer