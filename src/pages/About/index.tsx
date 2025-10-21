import { LazyImageWrapper } from '@/components/LazyImage'
import { Users, Award, Heart, Shield, Star, MapPin, Phone, Mail, Building, Briefcase, BadgeCheck, GraduationCap, User } from 'lucide-react'
import useSeo from '@/hooks/useSeo'

const About = () => {
  useSeo({
    title: '关于我们 - 悦心养老',
    description: '悦心养老服务集团专注为长者提供高品质养老服务，专业团队、完善体系与人文关怀并重。',
    keywords: ['关于悦心养老','企业文化','发展历程','养老服务','业务范畴','荣誉资质','团队风采'],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '悦心养老服务集团',
        url: typeof window !== 'undefined' ? window.location.origin : '',
        logo: (import.meta as any)?.env?.VITE_DEFAULT_OG_IMAGE || undefined
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: '悦心养老',
        url: typeof window !== 'undefined' ? window.location.href : '',
        image: (import.meta as any)?.env?.VITE_DEFAULT_OG_IMAGE || undefined,
        address: {
          '@type': 'PostalAddress',
          addressLocality: '上海市',
          addressCountry: '中国'
        },
        telephone: '400-123-4567'
      }
    ]
  })
  const companyStats = [
    { icon: <Users className="w-8 h-8" />, number: '5000+', label: '服务长者', color: 'text-blue-600' },
    { icon: <Award className="w-8 h-8" />, number: '13', label: '年专业经验', color: 'text-green-600' },
    { icon: <Heart className="w-8 h-8" />, number: '98%', label: '满意度', color: 'text-red-600' },
    { icon: <Shield className="w-8 h-8" />, number: '24h', label: '全天候服务', color: 'text-purple-600' }
  ]

  const timeline = [
    { year: '2010', title: '公司成立', desc: '悦心养老服务集团成立，专注养老服务' },
    { year: '2012', title: '首个社区', desc: '泊心庭养老社区正式运营' },
    { year: '2015', title: '服务扩展', desc: '怡心居康养中心开业，服务范围扩大' },
    { year: '2018', title: '教育服务', desc: '老年大学成立，提供精神文化服务' },
    { year: '2020', title: '数字化转型', desc: '引入智能化管理系统，提升服务质量' },
    { year: '2023', title: '品牌升级', desc: '完成品牌升级，成为行业标杆企业' }
  ]

  const values = [
    { icon: <Heart className="w-12 h-12 text-red-500" />, title: '关爱', desc: '以爱心和耐心对待每一位长者，让他们感受到家的温暖' },
    { icon: <Shield className="w-12 h-12 text-blue-500" />, title: '专业', desc: '专业的护理团队，提供科学、规范的养老服务' },
    { icon: <Star className="w-12 h-12 text-yellow-500" />, title: '品质', desc: '追求卓越品质，持续提升服务水平和用户体验' },
    { icon: <Users className="w-12 h-12 text-green-500" />, title: '尊重', desc: '尊重长者的人格和需求，维护他们的尊严和权利' }
  ]

  // 业务范畴
  const businessAreas = [
    { icon: <Building className="w-10 h-10 text-blue-600" />, title: '养老社区', desc: '泊心庭养老社区，提供全方位养老服务与关怀' },
    { icon: <Briefcase className="w-10 h-10 text-green-600" />, title: '康养中心', desc: '怡心居康养中心，专业康复与健康管理' },
    { icon: <GraduationCap className="w-10 h-10 text-purple-600" />, title: '老年大学', desc: '丰富课程，提升长者精神文化生活' },
    { icon: <Shield className="w-10 h-10 text-red-600" />, title: '专业咨询', desc: '心理、健康、法律咨询，提供专业指导' }
  ]

  // 荣誉资质
  const honors = [
    { title: '国家级示范养老机构', image: 'https://picsum.photos/seed/honor1/600/400', desc: '连续多年被判为国家级养老示范单位' },
    { title: 'ISO 服务质量认证', image: 'https://picsum.photos/seed/honor2/600/400', desc: '通过国际服务质量认证体系' },
    { title: '行业诚信单位', image: 'https://picsum.photos/seed/honor3/600/400', desc: '获得行业协会年度诚信单位称号' }
  ]

  // 团队风采
  const teamMembers = [
    { name: '王丽', position: '护理总监', experience: '15年养老护理经验', photo: 'https://picsum.photos/seed/team1/400/400' },
    { name: '张强', position: '康复师', experience: '10年康复训练与健康管理', photo: 'https://picsum.photos/seed/team2/400/400' },
    { name: '李敏', position: '课程导师', experience: '8年老年教育与课程设计', photo: 'https://picsum.photos/seed/team3/400/400' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">关于我们</h1>
          <p className="text-xl md:text-2xl opacity-90">专业养老，用心服务</p>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`${stat.color} mb-4 flex justify-center`}>{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">企业介绍</h2>
                <div className="w-24 h-1 bg-blue-600 mb-8"></div>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  悦心养老服务集团成立于2010年，是一家专注于为长者提供高品质养老服务的综合性企业。
                  我们秉承"以人为本，关爱长者"的服务理念，致力于为长者创造安全、舒适、温馨的养老环境。
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  集团拥有专业的护理团队、先进的设施设备和完善的服务体系，为长者提供全方位、多层次的养老服务，
                  让每一位长者都能享受幸福的晚年生活。我们的服务覆盖全国多个城市，成为行业内的标杆企业。
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Heart className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-gray-700">专业护理</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">安全保障</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-yellow-600" />
                    </div>
                    <span className="text-gray-700">品质服务</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-gray-700">温馨环境</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <LazyImageWrapper
                  src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20elderly%20care%20facility%20building%20with%20professional%20staff%2C%20warm%20and%20welcoming%20atmosphere%2C%20accessible%20design%2C%20bright%20lighting%2C%20professional%20photography&image_size=landscape_4_3"
                  alt="悦心养老设施"
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                  width={600}
                  height={400}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">发展历程</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="py-16 bg-gray-50" role="region" aria-labelledby="values-title">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 id="values-title" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">企业文化</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center" tabIndex={0} aria-label={`${value.title}：${value.desc}`}>
                <div className="flex justify-center mb-6">{value.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Scope */}
      <section className="py-16 bg-white" role="region" aria-labelledby="business-title">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="business-title" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">业务范畴</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            <p className="text-gray-600">覆盖养老社区、康养中心、老年大学与专业咨询四大板块</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {businessAreas.map((area, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-6 shadow-sm" tabIndex={0} aria-label={`${area.title}：${area.desc}`}>
                <div className="flex justify-center mb-4">{area.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{area.title}</h3>
                <p className="text-gray-600 text-center">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honors & Certifications */}
      <section className="py-16 bg-gray-50" role="region" aria-labelledby="honors-title">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="honors-title" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">荣誉资质</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            <p className="text-gray-600">持续提升服务品质，获得多项权威认证与荣誉</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {honors.map((h, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden" aria-label={`${h.title}：${h.desc}`}>
                <LazyImageWrapper
                  src={h.image}
                  alt={h.title}
                  className="w-full h-48 object-cover"
                  width={600}
                  height={300}
                />
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <BadgeCheck className="w-6 h-6 text-green-600" aria-hidden="true" />
                    <h3 className="text-xl font-semibold text-gray-800">{h.title}</h3>
                  </div>
                  <p className="text-gray-600">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-16 bg-white" role="region" aria-labelledby="team-title">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="team-title" className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">团队风采</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            <p className="text-gray-600">专业团队与温暖服务，共同守护长者幸福生活</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((m, i) => (
              <div key={i} className="bg-gray-50 rounded-lg shadow-sm overflow-hidden" tabIndex={0} aria-label={`${m.name}，${m.position}，${m.experience}`}>
                <LazyImageWrapper
                  src={m.photo}
                  alt={`${m.name} - ${m.position}`}
                  className="w-full h-56 object-cover"
                  width={400}
                  height={300}
                />
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-1">
                    <User className="w-5 h-5 text-blue-600" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-gray-800">{m.name}</h3>
                  </div>
                  <p className="text-gray-700">{m.position}</p>
                  <p className="text-gray-600 text-sm mt-1">{m.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">联系我们</h2>
            <p className="text-xl opacity-90">欢迎随时与我们联系，了解更多服务详情</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">客服热线</h3>
              <p className="text-lg">400-123-4567</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">邮箱地址</h3>
              <p className="text-lg">info@yuexin.com</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">公司地址</h3>
              <p className="text-lg">北京市朝阳区xxx路xxx号</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About