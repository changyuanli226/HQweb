import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Save, Eye, Tag, Calendar, Image, AlertCircle, CheckCircle } from 'lucide-react'
import { getNewsById, saveNews, type NewsItem } from '../../utils/newsStorage'
import { addLog } from '../../utils/authStorage'

const categories = ['AI智能体', 'GEO搜索优化', 'AI数字员工', '行业资讯']

export default function NewsEdit() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    cover_image: '',
    category: 'AI智能体',
    status: 'draft' as 'published' | 'draft'
  })

  // 检查登录
  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) {
      navigate('/admin/login')
    }
  }, [navigate])

  // 加载数据
  useEffect(() => {
    if (id && id !== 'new') {
      const existing = getNewsById(id)
      if (existing) {
        setFormData({
          title: existing.title,
          excerpt: existing.excerpt,
          content: existing.content,
          cover_image: existing.cover_image,
          category: existing.category,
          status: existing.status
        })
      }
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    await new Promise(resolve => setTimeout(resolve, 800))

    const existing = id && id !== 'new' ? getNewsById(id) : null
    const newsData: NewsItem = {
      id: id || Date.now().toString(),
      ...formData,
      published_at: formData.status === 'published'
        ? (existing?.published_at || new Date().toISOString().split('T')[0])
        : '',
      views: existing?.views || 0,
      author: existing?.author || '华企智能'
    }

    saveNews(newsData)

    const actionType = (id && id !== 'new') ? 'edit_news' : 'create_news'
    const actionLabel = (id && id !== 'new') ? '编辑' : '创建'
    addLog(actionType, `${actionLabel}新闻: ${newsData.title}`)

    setLoading(false)
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      navigate('/admin/news')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-dark-800 border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Link
              to="/admin/news"
              className="flex items-center gap-2 text-dark-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">返回列表</span>
            </Link>
            <div className="w-px h-6 bg-white/10" />
            <span className="text-white font-semibold">
              {id && id !== 'new' ? '编辑新闻' : '发布新闻'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-2 text-emerald-400 text-sm">
                <CheckCircle className="w-4 h-4" />
                保存成功
              </span>
            )}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white gradient-bg hover:opacity-90 transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {loading ? '保存中...' : '保存'}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-20 p-6">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          {/* 状态提示 */}
          {saved && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <p className="text-emerald-400 text-sm">保存成功</p>
            </div>
          )}

          {/* 基本信息 */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6 space-y-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Tag className="w-5 h-5 text-primary-400" />
              基本信息
            </h3>

            <div>
              <label className="block text-dark-400 text-sm font-medium mb-2">
                标题 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50"
                placeholder="请输入文章标题"
                required
              />
            </div>

            <div>
              <label className="block text-dark-400 text-sm font-medium mb-2">
                摘要
              </label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 resize-none"
                placeholder="请输入文章摘要（显示在列表中）"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-dark-400 text-sm font-medium mb-2">
                  分类
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500/50 cursor-pointer [&>option]:bg-dark-800 [&>option]:text-dark-100"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-dark-400 text-sm font-medium mb-2">
                  状态
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'published' | 'draft' })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500/50 cursor-pointer [&>option]:bg-dark-800 [&>option]:text-dark-100"
                >
                  <option value="draft">草稿</option>
                  <option value="published">已发布</option>
                </select>
              </div>
            </div>
          </div>

          {/* 封面图 */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6 space-y-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Image className="w-5 h-5 text-primary-400" />
              封面图片
            </h3>

            <div>
              <label className="block text-dark-400 text-sm font-medium mb-2">
                图片地址
              </label>
              <input
                type="url"
                value={formData.cover_image}
                onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {formData.cover_image && (
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={formData.cover_image}
                  alt="封面预览"
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=图片加载失败'
                  }}
                />
              </div>
            )}
          </div>

          {/* 内容 */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6 space-y-6">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-400" />
              文章内容
            </h3>

            <div>
              <label className="block text-dark-400 text-sm font-medium mb-2">
                内容 (支持 HTML)
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={15}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 font-mono text-sm resize-none"
                placeholder="请输入文章内容，支持 HTML 标签..."
              />
              <p className="text-dark-500 text-xs mt-2">
                支持 HTML 标签：&lt;h2&gt;、&lt;p&gt;、&lt;ul&gt;、&lt;li&gt;、&lt;strong&gt;、&lt;a&gt; 等
              </p>
            </div>
          </div>

          {/* 预览提示 */}
          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <p className="text-blue-400 text-sm flex items-center gap-2">
              <Eye className="w-4 h-4" />
              保存后可在新闻列表中预览，或直接访问 /news 查看
            </p>
          </div>
        </form>
      </main>
    </div>
  )
}
