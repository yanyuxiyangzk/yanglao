import { useState } from 'react'
import { Card, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Calendar, User, Eye, Search, Filter, ChevronRight } from 'lucide-react'
import { LazyImageWrapper } from '@/components/LazyImage'
import { useSeo } from '@/hooks/useSeo'

interface NewsItem {
  id: number
  title: string
  summary: string
  content: string
  category: string
  author: string
  publishDate: string
  views: number
  image: string
  tags: string[]
}

const News = () => {

  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null)

  const categories = ['全部', '公司新闻', '行业动态', '政策解读', '健康知识', '活动预告']

  const newsData: NewsItem[] = [
    {
      id: 1,
      title: '悦心养老集团荣获2024年度养老服务创新奖',
      summary: '悦心养老集团凭借创新的养老服务模式和优质的服务质量，荣获2024年度养老服务创新奖...',
      content: '悦心养老集团凭借创新的养老服务模式和优质的服务质量，荣获2024年度养老服务创新奖。这一荣誉体现了我们在养老服务领域的专业实力和创新精神。',
      category: '公司新闻',
      author: '编辑部',
      publishDate: '2024-01-15',
      views: 1250,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20elderly%20care%20facility%20award%20ceremony%2C%20professional%20setting%2C%20bright%20lighting%2C%20happy%20elderly%20people%2C%20award%20trophy%2C%20formal%20event&image_size=landscape_4_3',
      tags: ['获奖', '创新', '服务']
    },
    {
      id: 2,
      title: '智能养老：科技赋能养老服务新模式',
      summary: '随着人工智能、物联网等技术的发展，智能养老正在成为养老服务的新趋势...',
      content: '随着人工智能、物联网等技术的发展，智能养老正在成为养老服务的新趋势。悦心养老集团积极拥抱科技变革，在旗下养老机构中引入智能设备和系统。',
      category: '行业动态',
      author: '技术部',
      publishDate: '2024-01-12',
      views: 980,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Smart%20elderly%20care%20technology%2C%20modern%20devices%2C%20friendly%20interface%2C%20professional%20caregivers%2C%20clean%20medical%20environment%2C%20warm%20lighting&image_size=landscape_4_3',
      tags: ['智能养老', '科技', '创新']
    },
    {
      id: 3,
      title: '国家发布养老服务业发展新政，利好频出',
      summary: '国家相关部门发布《关于促进养老服务业高质量发展的指导意见》，为养老服务业发展提供政策支持...',
      content: '国家相关部门发布《关于促进养老服务业高质量发展的指导意见》，从财政支持、税收优惠、人才培养等多个方面为养老服务业发展提供政策支持。',
      category: '政策解读',
      author: '政策研究部',
      publishDate: '2024-01-10',
      views: 1580,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Government%20policy%20document%2C%20professional%20office%20setting%2C%20official%20seal%2C%20elderly%20care%20policy%2C%20formal%20atmosphere%2C%20bright%20lighting&image_size=landscape_4_3',
      tags: ['政策', '政府', '支持']
    },
    {
      id: 4,
      title: '老年人冬季养生指南：健康过冬的5个小贴士',
      summary: '冬季是老年人疾病高发期，科学的养生方法对于保障老年人健康至关重要...',
      content: '冬季是老年人疾病高发期，科学的养生方法对于保障老年人健康至关重要。我们的专业医护团队为您总结了5个实用的冬季养生小贴士。',
      category: '健康知识',
      author: '医疗部',
      publishDate: '2024-01-08',
      views: 2150,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20people%20winter%20health%20care%2C%20warm%20indoor%20environment%2C%20comfortable%20clothing%2C%20healthy%20food%2C%20professional%20medical%20staff%2C%20caring%20atmosphere&image_size=landscape_4_3',
      tags: ['健康', '养生', '冬季']
    },
    {
      id: 5,
      title: '悦心老年大学2024春季课程报名开始',
      summary: '悦心老年大学2024年春季课程现已开始报名，开设书法、绘画、音乐、舞蹈多个课程...',
      content: '悦心老年大学2024年春季课程现已开始报名，开设书法、绘画、音乐、舞蹈、摄影、计算机等多个课程，欢迎广大老年朋友报名参加。',
      category: '活动预告',
      author: '老年大学',
      publishDate: '2024-01-05',
      views: 1680,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Elderly%20university%20classroom%2C%20seniors%20learning%20calligraphy%2C%20bright%20classroom%2C%20professional%20teacher%2C%20learning%20materials%2C%20warm%20atmosphere&image_size=landscape_4_3',
      tags: ['老年大学', '课程', '报名']
    },
    {
      id: 6,
      title: '泊心庭养老社区开展春节联欢活动',
      summary: '为迎接春节的到来，泊心庭养老社区组织开展了丰富多彩的春节联欢活动...',
      content: '为迎接春节的到来，泊心庭养老社区组织开展了丰富多彩的春节联欢活动，包括文艺表演、游戏互动、美食品尝等环节。',
      category: '公司新闻',
      author: '活动部',
      publishDate: '2024-01-03',
      views: 1320,
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Spring%20Festival%20celebration%20at%20elderly%20care%20community%2C%20happy%20seniors%2C%20traditional%20decorations%2C%20red%20lanterns%2C%20performance%20stage%2C%20festive%20atmosphere&image_size=landscape_4_3',
      tags: ['春节', '活动', '联欢']
    }
  ]

  // 动态 SEO 与 JSON-LD
  useSeo({
    title: selectedNews ? `${selectedNews.title} - 新闻资讯 - 悦心养老` : '新闻资讯 - 悦心养老',
    description: selectedNews ? selectedNews.summary : '公司新闻、行业动态、健康知识与活动预告，一站式了解悦心养老最新资讯。',
    keywords: selectedNews ? ['新闻资讯', selectedNews.category, ...selectedNews.tags, '悦心养老'] : ['新闻资讯','养老行业','健康知识','活动预告','悦心养老'],
    og: {
      type: selectedNews ? 'article' : 'website',
      title: selectedNews ? selectedNews.title : '新闻资讯 - 悦心养老',
      description: selectedNews ? selectedNews.summary : '公司新闻、行业动态、健康知识与活动预告，一站式了解悦心养老最新资讯。',
      image: selectedNews ? selectedNews.image : undefined,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: selectedNews ? selectedNews.title : '新闻资讯 - 悦心养老',
      description: selectedNews ? selectedNews.summary : '公司新闻、行业动态、健康知识与活动预告，一站式了解悦心养老最新资讯。',
      image: selectedNews ? selectedNews.image : undefined,
    },
    jsonLd: selectedNews ? {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: selectedNews.title,
      datePublished: selectedNews.publishDate,
      dateModified: selectedNews.publishDate,
      author: { '@type': 'Person', name: selectedNews.author },
      image: [selectedNews.image],
      articleSection: selectedNews.category,
      articleBody: selectedNews.content,
      keywords: selectedNews.tags.join(','),
      mainEntityOfPage: { '@type': 'WebPage', '@id': (typeof window !== 'undefined' ? window.location.href : '') + `#news-${selectedNews.id}` }
    } : {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '新闻资讯',
      description: '公司新闻、行业动态、健康知识与活动预告，一站式了解悦心养老最新资讯。',
      hasPart: newsData.map(n => ({
        '@type': 'NewsArticle',
        headline: n.title,
        datePublished: n.publishDate,
        author: { '@type': 'Person', name: n.author },
        image: [n.image],
        articleSection: n.category,
        keywords: n.tags.join(','),
        url: (typeof window !== 'undefined' ? window.location.href : '') + `#news-${n.id}`
      }))
    }
  })

  const filteredNews = newsData.filter(news => {
    const matchesCategory = selectedCategory === '全部' || news.category === selectedCategory
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.summary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleNewsClick = (news: NewsItem) => {
    setSelectedNews(news)
  }

  const handleBackToList = () => {
    setSelectedNews(null)
  }

  if (selectedNews) {
    return (
      <div className="min-h-screen py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <Button 
            variant="outline" 
            onClick={handleBackToList}
            className="mb-6 elderly-button"
          >
            ← 返回列表
          </Button>
          
          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="aspect-video">
              <LazyImageWrapper
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                width={1280}
                height={720}
                sizes="(max-width: 768px) 100vw, 1280px"
              />
            </div>
            
            <div className="p-8">
              <div className="flex items-center space-x-4 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {selectedNews.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  {selectedNews.publishDate}
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <User className="w-4 h-4 mr-1" />
                  {selectedNews.author}
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Eye className="w-4 h-4 mr-1" />
                  {selectedNews.views}
                </div>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {selectedNews.title}
              </h1>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedNews.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {selectedNews.content}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  悦心养老集团一直致力于为老年人提供最优质的养老服务，我们将继续努力，
                  不断提升服务质量，为老年人创造更加美好的晚年生活。
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-16">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">新闻资讯</h1>
          <p className="text-xl opacity-90">了解最新养老资讯和公司动态</p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索新闻..."
                aria-label="搜索新闻"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
              />
            </div>
            
            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                aria-label="选择新闻分类"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] elderly-input"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[44px] elderly-button ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-300'
                }`}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news) => (
            <Card 
              key={news.id} 
              hover 
              className="cursor-pointer group"
              onClick={() => handleNewsClick(news)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleNewsClick(news) } }}
            >
              <CardBody className="p-0">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <LazyImageWrapper
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    width={1280}
                    height={720}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                      {news.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-xs">
                      <Eye className="w-3 h-3 mr-1" />
                      {news.views}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {news.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {news.summary}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {news.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {news.publishDate}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 group-hover:text-blue-600 transition-colors" />
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-3">
                    {news.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
        
        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">没有找到相关新闻</h3>
            <p className="text-gray-500">请尝试其他搜索关键词或选择不同的分类</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default News