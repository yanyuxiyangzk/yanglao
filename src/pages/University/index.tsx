import { useState, useEffect } from 'react'
import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { BookOpen, Users, Clock, Award, Star, Phone, Mail, MapPin, Calendar, User, Check } from 'lucide-react'
import { LazyImageWrapper } from '@/components/LazyImage'
import useSeo from '@/hooks/useSeo'
import { siteSeo } from '@/config/seo'

interface Course {
  id: number
  name: string
  description: string
  teacher: string
  duration: string
  schedule: string
  price: string
  capacity: number
  enrolled: number
  level: string
  image: string
  features: string[]
}

interface Teacher {
  id: number
  name: string
  specialty: string
  experience: string
  description: string
  avatar: string
  rating: number
  students: number
}

interface Review {
  id: number
  name: string
  course: string
  rating: number
  comment: string
  date: string
}

const University = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [showRegistration, setShowRegistration] = useState(false)
  useSeo({
    title: '悦心老年大学 - 课程报名与师资团队',
    description: '悦心老年大学提供书法、声乐、舞蹈、智能手机等课程，专业师资团队与贴心服务，适合老年朋友学习与社交。',
    keywords: ['老年大学','老年教育','课程报名','师资力量','悦心','养老服务'],
    og: {
      type: 'website',
      title: '悦心老年大学 - 课程报名与师资团队',
      description: '丰富课程与专业师资，欢迎报名参与学习与交流。',
      image: `${siteSeo.baseUrl}/images/og-university.jpg`
    },
    twitter: {
      card: 'summary_large_image',
      title: '悦心老年大学 - 课程报名与师资团队',
      description: '丰富课程与专业师资，欢迎报名参与学习与交流。',
      image: `${siteSeo.baseUrl}/images/og-university.jpg`
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '悦心老年大学课程',
      description: '书法、声乐、舞蹈、智能手机等课程集合',
      url: `${siteSeo.baseUrl}/university`,
      hasPart: [
        { '@type': 'Course', name: '书法基础班', description: '学习楷书基础笔画与结构', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Course', name: '声乐启蒙班', description: '进行基础发声与歌曲演唱训练', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Course', name: '智能手机应用班', description: '学习智能手机常用功能与安全使用', provider: { '@type': 'Organization', name: siteSeo.siteName } },
        { '@type': 'Course', name: '国标舞基础班', description: '提升肢体协调与舞蹈基础', provider: { '@type': 'Organization', name: siteSeo.siteName } }
      ]
    }
  })

  const courses: Course[] = [
    {
      id: 1,
      name: '书法绘画班',
      description: '传承中华传统文化，提升艺术修养，培养审美情趣',
      teacher: '王老师',
      duration: '3个月',
      schedule: '每周二、四 14:00-16:00',
      price: '￥480',
      capacity: 25,
      enrolled: 18,
      level: '零基础',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20people%20learning%20calligraphy%20and%20painting%2C%20traditional%20Chinese%20art%2C%20peaceful%20classroom%2C%20professional%20teacher%2C%20art%20supplies%2C%20cultural%20atmosphere&image_size=landscape_4_3',
      features: ['零基础教学', '小班授课', '作品展示', '文化体验']
    },
    {
      id: 2,
      name: '声乐合唱班',
      description: '培养音乐素养，享受歌唱乐趣，提升生活品质',
      teacher: '李老师',
      duration: '4个月',
      schedule: '每周三、五 09:00-11:00',
      price: '￥520',
      capacity: 30,
      enrolled: 22,
      level: '初级',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20choir%20singing%2C%20music%20classroom%2C%20piano%20accompaniment%2C%20harmonious%20atmosphere%2C%20professional%20music%20teacher%2C%20warm%20lighting&image_size=landscape_4_3',
      features: ['专业指导', '合唱训练', '舞台表演', '音乐欣赏']
    },
    {
      id: 3,
      name: '舞蹈健身班',
      description: '强身健体，优雅舞姿，保持年轻活力',
      teacher: '张老师',
      duration: '3个月',
      schedule: '每周一、三 15:00-17:00',
      price: '￥450',
      capacity: 20,
      enrolled: 15,
      level: '零基础',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20people%20dancing%20gracefully%2C%20dance%20studio%2C%20professional%20dance%20teacher%2C%20elegant%20movements%2C%20mirrored%20walls%2C%20motivating%20atmosphere&image_size=landscape_4_3',
      features: ['形体训练', '舞蹈基础', '健身塑形', '社交互动']
    },
    {
      id: 4,
      name: '智能手机班',
      description: '掌握现代技术，享受数字生活，跟上时代步伐',
      teacher: '陈老师',
      duration: '2个月',
      schedule: '每周五 14:00-16:00',
      price: '￥380',
      capacity: 15,
      enrolled: 12,
      level: '零基础',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20people%20learning%20smartphones%2C%20patient%20teacher%2C%20modern%20classroom%2C%20digital%20devices%2C%20step-by-step%20instruction%2C%20encouraging%20environment&image_size=landscape_4_3',
      features: ['一对一辅导', '实用操作', '安全上网', '生活应用']
    },
    {
      id: 5,
      name: '摄影艺术班',
      description: '记录美好瞬间，提升摄影技巧，发现生活之美',
      teacher: '赵老师',
      duration: '3个月',
      schedule: '每周二、六 10:00-12:00',
      price: '￥580',
      capacity: 18,
      enrolled: 13,
      level: '初级',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20people%20learning%20photography%2C%20outdoor%20photography%20class%2C%20professional%20cameras%2C%20beautiful%20scenery%2C%20patient%20instruction%2C%20creative%20atmosphere&image_size=landscape_4_3',
      features: ['户外实践', '作品点评', '技巧分享', '艺术欣赏']
    },
    {
      id: 6,
      name: '健康养生班',
      description: '科学养生，预防疾病，享受健康长寿',
      teacher: '刘医生',
      duration: '2个月',
      schedule: '每周四 09:00-11:00',
      price: '￥420',
      capacity: 35,
      enrolled: 28,
      level: '零基础',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20health%20seminar%2C%20medical%20professional%20teaching%2C%20healthy%20lifestyle%2C%20nutrition%20education%2C%20interactive%20classroom%2C%20professional%20setting&image_size=landscape_4_3',
      features: ['专家授课', '实用知识', '互动答疑', '健康指导']
    }
  ]

  const teachers: Teacher[] = [
    {
      id: 1,
      name: '王老师',
      specialty: '书法绘画',
      experience: '20年教学经验',
      description: '中国书法家协会会员，多次获得国家级奖项，擅长传统书画教学',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20Chinese%20calligraphy%20teacher%2C%20wise%20elderly%20instructor%2C%20traditional%20Chinese%20clothing%2C%20kind%20smile%2C%20artistic%20atmosphere%2C%20portrait%20style&image_size=square',
      rating: 4.9,
      students: 800
    },
    {
      id: 2,
      name: '李老师',
      specialty: '声乐合唱',
      experience: '15年教学经验',
      description: '音乐学院声乐系教授，指导学生多次获奖，专业声乐教学',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20music%20teacher%2C%20middle-aged%20instructor%2C%20elegant%20appearance%2C%20musical%20background%2C%20warm%20smile%2C%20portrait%20style&image_size=square',
      rating: 4.8,
      students: 650
    },
    {
      id: 3,
      name: '张老师',
      specialty: '舞蹈健身',
      experience: '18年教学经验',
      description: '舞蹈家协会理事，编排舞蹈作品广受好评，专业舞蹈指导',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20dance%20instructor%2C%20fit%20middle-aged%20teacher%2C%20graceful%20posture%2C%20dance%20studio%20background%2C%20encouraging%20smile%2C%20portrait%20style&image_size=square',
      rating: 4.7,
      students: 720
    },
    {
      id: 4,
      name: '陈老师',
      specialty: '智能手机',
      experience: '10年教学经验',
      description: '信息技术专家，擅长老年人的智能设备教学，耐心细致',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Patient%20technology%20teacher%2C%20middle-aged%20instructor%2C%20friendly%20appearance%2C%20modern%20classroom%20background%2C%20helpful%20gesture%2C%20portrait%20style&image_size=square',
      rating: 4.9,
      students: 1200
    }
  ]

  const reviews: Review[] = [
    {
      id: 1,
      name: '张阿姨',
      course: '书法绘画班',
      rating: 5,
      comment: '王老师教得很好，从零基础到现在能写出一手漂亮的毛笔字，非常有成就感！',
      date: '2024-01-10'
    },
    {
      id: 2,
      name: '李大爷',
      course: '声乐合唱班',
      rating: 5,
      comment: '在这里不仅学到了唱歌技巧，还交到了很多朋友，生活变得更加充实。',
      date: '2024-01-08'
    },
    {
      id: 3,
      name: '王奶奶',
      course: '智能手机班',
      rating: 5,
      comment: '陈老师很耐心，一步步教我们使用手机，现在我也能和孩子视频通话了！',
      date: '2024-01-05'
    }
  ]

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course)
  }

  const handleRegistration = () => {
    setShowRegistration(true)
  }

  const closeModal = () => {
    setSelectedCourse(null)
    setShowRegistration(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (selectedCourse || showRegistration)) {
        closeModal()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedCourse, showRegistration])

  return (
    <div className="min-h-screen py-16 bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mb-16">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">悦心老年大学</h1>
          <p className="text-xl opacity-90">活到老，学到老，享受学习的乐趣</p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* School Introduction */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">学校简介</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              悦心老年大学致力于为长者提供丰富多彩的学习机会，让学习成为一种享受，让知识充实生活
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-600 leading-relaxed mb-6">
                悦心老年大学成立于2018年，是一所专门为长者提供教育服务的综合性学习机构。我们秉承"活到老，学到老"的教育理念，为长者提供多元化的学习课程和丰富的文化活动。
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                学校拥有现代化的教学设施，舒适的学习环境，专业的师资团队，致力于为长者创造优质的学习体验。
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-6 bg-white rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                  <div className="text-sm text-gray-600">精品课程</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-green-600 mb-2">2000+</div>
                  <div className="text-sm text-gray-600">学员数量</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-purple-600 mb-2">30+</div>
                  <div className="text-sm text-gray-600">专业教师</div>
                </div>
                <div className="text-center p-6 bg-white rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-orange-600 mb-2">98%</div>
                  <div className="text-sm text-gray-600">满意度</div>
                </div>
              </div>
            </div>
            
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <LazyImageWrapper
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=现代化老年大学教室，明亮宽敞的学习环境，舒适的座椅，现代化的教学设备，温馨和谐氛围&image_size=landscape_16_9"
                alt="悦心老年大学"
                className="w-full h-full object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1280px"
              />
            </div>
          </div>
        </section>

        {/* Course Introduction */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">精品课程</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              多样化的课程设置，满足不同兴趣需求，让每位学员都能找到适合自己的学习内容
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <Card key={course.id} hover className="cursor-pointer group">
                <CardBody className="p-0">
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <LazyImageWrapper
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">
                        {course.level}
                      </span>
                      <span className="text-lg font-bold text-purple-600">
                        {course.price}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                      {course.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4">
                      {course.description}
                    </p>
                    
                    <div className="space-y-2 text-xs text-gray-500 mb-4">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-2" />
                        <span>授课老师：{course.teacher}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-2" />
                        <span>课程时长：{course.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-2" />
                        <span>上课时间：{course.schedule}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {course.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xs text-gray-500">
                        已报名 {course.enrolled}/{course.capacity} 人
                      </div>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <Button 
                      variant="primary" 
                      className="w-full elderly-button"
                      onClick={() => handleCourseClick(course)}
                    >
                      了解详情
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Teacher Team */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">师资力量</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              专业的教师团队，丰富的教学经验，为学员提供优质的教学服务
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachers.map((teacher) => (
              <Card key={teacher.id} hover className="text-center">
                <CardBody>
                  <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden">
                    <LazyImageWrapper
                      src={teacher.avatar}
                      alt={teacher.name}
                      className="w-full h-full object-cover"
                      sizes="64px"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{teacher.name}</h3>
                  <p className="text-purple-600 font-medium mb-2">{teacher.specialty}</p>
                  <p className="text-sm text-gray-500 mb-3">{teacher.experience}</p>
                  <p className="text-sm text-gray-600 mb-4">{teacher.description}</p>
                  
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span>{teacher.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      <span>{teacher.students}+</span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* Student Reviews */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">学员评价</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              听听学员们的真实感受，了解他们的学习体验
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <Card key={review.id} hover>
                <CardBody>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                      <User className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.course}</p>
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
                  
                  <p className="text-gray-600 text-sm mb-4">{review.comment}</p>
                  
                  <p className="text-xs text-gray-400">{review.date}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-center text-white">
            <h2 className="text-2xl font-semibold mb-4">开启您的学习之旅</h2>
            <p className="mb-6 max-w-2xl mx-auto">
              无论您是想学习新技能，还是想结识志同道合的朋友，悦心老年大学都是您的理想选择
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={handleRegistration}
              >
                立即报名
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-white border-white hover:bg-white hover:text-purple-600 elderly-button"
              >
                预约参观
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">联系我们</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">咨询电话</h3>
                <p className="text-gray-600 mb-2">400-123-4567</p>
                <p className="text-sm text-gray-500">周一至周五 9:00-17:00</p>
              </CardBody>
            </Card>
            
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">邮箱地址</h3>
                <p className="text-gray-600 mb-2">university@yuexin.com</p>
                <p className="text-sm text-gray-500">我们会在24小时内回复</p>
              </CardBody>
            </Card>
            
            <Card hover className="text-center">
              <CardBody>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">学校地址</h3>
                <p className="text-gray-600 mb-2">北京市朝阳区xxx路xxx号</p>
                <p className="text-sm text-gray-500">欢迎预约参观</p>
              </CardBody>
            </Card>
          </div>
        </section>
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 id="course-modal-title" className="text-2xl font-bold text-gray-800">{selectedCourse.name}</h2>
                <button 
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                  aria-label="关闭课程详情"
                >
                  ×
                </button>
              </div>
              
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <LazyImageWrapper
                  src={selectedCourse.image}
                  alt={selectedCourse.name}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 640px) 100vw, 800px"
                />
              </div>
              
              <div className="space-y-4 mb-6">
                <p className="text-gray-600">{selectedCourse.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><strong>授课老师：</strong>{selectedCourse.teacher}</div>
                  <div><strong>课程时长：</strong>{selectedCourse.duration}</div>
                  <div><strong>上课时间：</strong>{selectedCourse.schedule}</div>
                  <div><strong>课程价格：</strong>{selectedCourse.price}</div>
                  <div><strong>课程级别：</strong>{selectedCourse.level}</div>
                  <div><strong>剩余名额：</strong>{selectedCourse.capacity - selectedCourse.enrolled}人</div>
                </div>
                
                <div>
                  <strong className="block mb-2">课程特色：</strong>
                  <div className="flex flex-wrap gap-2">
                    {selectedCourse.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  variant="primary" 
                  className="flex-1"
                  onClick={() => {
                    closeModal()
                    handleRegistration()
                  }}
                >
                  立即报名
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={closeModal}
                >
                  稍后再看
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" role="dialog" aria-modal="true" aria-labelledby="registration-modal-title">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-6">
              <h2 id="registration-modal-title" className="text-xl font-bold text-gray-800">课程报名</h2>
              <button 
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-2xl"
                aria-label="关闭报名"
              >
                ×
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[44px] elderly-input"
                  placeholder="请输入您的姓名"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">联系电话</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[44px] elderly-input"
                  placeholder="请输入您的联系电话"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">选择课程</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[44px] elderly-input">
                  {courses.map((course) => (
                    <option key={course.id} value={course.name}>
                      {course.name} - {course.price}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-4 pt-4">
                <Button type="submit" variant="primary" className="flex-1 elderly-button">
                  提交报名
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

export default University