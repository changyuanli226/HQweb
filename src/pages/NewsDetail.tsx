import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { ArrowLeft, Calendar, Eye, Share2, MessageCircle } from 'lucide-react'
import { getNewsById, incrementViews, type NewsItem } from '../utils/newsStorage'

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>()
  const [news, setNews] = useState<NewsItem | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      const found = getNewsById(id)
      if (found) {
        incrementViews(id)
        found.views += 1
      }
      setNews(found || null)
    }
    setLoading(false)
  }, [id])

  if (loading) {
    return (
      <div className="pt-20">
        <div className="animate-pulse">
          <div className="h-80 bg-white/5" />
          <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
            <div className="h-8 bg-white/5 rounded w-1/4" />
            <div className="h-12 bg-white/5 rounded" />
            <div className="h-4 bg-white/5 rounded w-full" />
            <div className="h-4 bg-white/5 rounded w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!news) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">文章不存在</h2>
          <Link to="/news" className="text-primary-400 hover:text-primary-300">
            返回行业动态
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <SEO 
        title={`${news.title} - 华企智能行业动态`}
        description={news.content.replace(/<[^>]+>/g, '').slice(0, 120)}
        url={`https://www.agentflowx.top/news/${news.id}`}
      />
      <div className="pt-20">
        {/* Hero */}
        <div className="relative h-[400px] lg:h-[500px]">
          <img
            src={news.cover_image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-4xl mx-auto">
              <Link
                to="/news"
                className="inline-flex items-center gap-2 text-dark-300 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                返回行业动态
              </Link>
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-primary-500/20 text-primary-400 mb-4">
                {news.category}
              </span>
              <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                {news.title}
              </h1>
              <div className="flex items-center gap-6 text-dark-400">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {news.published_at}
                </span>
                <span className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  {news.views} 次阅读
                </span>
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  {news.author}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <article 
              className="prose prose-invert prose-lg max-w-none
                prose-headings:text-white prose-headings:font-bold
                prose-p:text-dark-300 prose-p:leading-relaxed
                prose-a:text-primary-400 prose-a:no-underline hover:prose-a:text-primary-300
                prose-strong:text-white
                prose-li:text-dark-300
                prose-blockquote:border-l-primary-500 prose-blockquote:text-dark-400"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-dark-400">分享本文</span>
              <div className="flex items-center gap-4">
                <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <Share2 className="w-5 h-5 text-dark-400" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
