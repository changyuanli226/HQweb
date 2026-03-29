import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { ArrowRight, Calendar, Eye, Search } from 'lucide-react'
import { getPublishedNews, type NewsItem } from '../utils/newsStorage'

const pageSEO = {
  title: '行业动态 - 华企智能 | AI行业资讯与最新消息',
  description: '了解AI智能体、GEO搜索优化、AI数字员工等领域的最新动态和行业资讯。华企智能为您分享前沿AI技术和企业数字化转型案例。',
  keywords: '行业动态,AI资讯,AI新闻,智能体动态,GEO优化资讯,人工智能新闻',
  url: 'https://www.agentflowx.top/news',
}

const categories = ['全部', 'AI智能体', 'GEO搜索优化', 'AI数字员工', '行业资讯']

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('全部')
  const [search, setSearch] = useState('')

  useEffect(() => {
    setNews(getPublishedNews())
    setLoading(false)
  }, [])

  const filteredNews = news.filter(item => {
    const matchCategory = category === '全部' || item.category === category
    const matchSearch = item.title.includes(search) || item.excerpt.includes(search)
    return matchCategory && matchSearch
  })

  return (
    <>
      <SEO {...pageSEO} />
      <div className="pt-20">
        {/* Hero */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary-500/8 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-violet-500/5 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              行业<span className="gradient-text">动态</span>
            </h1>
            <p className="text-lg text-dark-300 max-w-2xl mx-auto leading-relaxed">
              追踪AI前沿动态，了解行业最新资讯
            </p>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      category === cat
                        ? 'gradient-bg text-white'
                        : 'bg-white/5 text-dark-300 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                <input
                  type="text"
                  placeholder="搜索文章..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* News List */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="glass-card overflow-hidden animate-pulse">
                    <div className="h-48 bg-white/5" />
                    <div className="p-6 space-y-3">
                      <div className="h-4 bg-white/5 rounded w-1/3" />
                      <div className="h-6 bg-white/5 rounded" />
                      <div className="h-4 bg-white/5 rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredNews.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.map(item => (
                  <Link
                    key={item.id}
                    to={`/news/${item.id}`}
                    className="glass-card overflow-hidden group hover:border-primary-500/30 transition-all"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.cover_image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-dark-500 text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {item.published_at}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {item.views}
                        </span>
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-dark-400 text-sm line-clamp-2 mb-4">
                        {item.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1 text-primary-400 text-sm font-medium group-hover:gap-2 transition-all">
                        阅读全文 <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-dark-400 text-lg">暂无相关文章</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
