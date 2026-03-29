import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Edit, Trash2, Eye, LogOut, Menu, X, Calendar, Tag, LayoutDashboard, ClipboardList, KeyRound, Key, ChevronLeft, ChevronRight } from 'lucide-react'
import { getAllNews, deleteNews, type NewsItem } from '../../utils/newsStorage'
import { addLog } from '../../utils/authStorage'

export default function NewsList() {
  const navigate = useNavigate()
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) {
      navigate('/admin/login')
      return
    }

    setNews(getAllNews())
    setLoading(false)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
  }

  const handleDelete = (id: string) => {
    const item = news.find(n => n.id === id)
    if (confirm(`确定要删除新闻"${item?.title || ''}"吗？`)) {
      deleteNews(id)
      addLog('delete_news', `删除新闻: ${item?.title || id}`)
      setNews(getAllNews())
    }
  }

  const filteredNews = news.filter(item =>
    item.title.includes(search) || item.category.includes(search)
  )

  const totalPages = Math.ceil(filteredNews.length / pageSize)
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1))
  const paginatedNews = filteredNews.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize)

  const goToPage = (page: number) => {
    setCurrentPage(page)
    tableRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-dark-800 border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <span className="text-white font-semibold">管理后台</span>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white p-2">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-dark-800 border-r border-white/10 z-40
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Tag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold">华企智能</h1>
              <p className="text-dark-500 text-xs">内容管理系统</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>数据概览</span>
          </Link>
          <Link
            to="/admin/news"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-500/10 text-primary-400"
          >
            <Tag className="w-5 h-5" />
            <span>新闻管理</span>
          </Link>
          <Link
            to="/admin/login-logs"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ClipboardList className="w-5 h-5" />
            <span>登录日志</span>
          </Link>
          <Link
            to="/admin/change-password"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <KeyRound className="w-5 h-5" />
            <span>修改密码</span>
          </Link>
          <Link
            to="/admin/api-settings"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Key className="w-5 h-5" />
            <span>API 设置</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
            <span>查看网站</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-dark-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>退出登录</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-6 pt-20 lg:pt-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">新闻管理</h2>
              <p className="text-dark-400">管理您的行业动态文章</p>
            </div>
            <Link
              to="/admin/news/edit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-white gradient-bg hover:opacity-90 transition-all"
            >
              <Plus className="w-5 h-5" />
              发布新闻
            </Link>
          </div>

          {/* Search */}
          <div className="mb-6" ref={tableRef}>
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
              <input
                type="text"
                placeholder="搜索新闻标题..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-dark-400 font-medium p-4">封面</th>
                    <th className="text-left text-dark-400 font-medium p-4">标题</th>
                    <th className="text-left text-dark-400 font-medium p-4">分类</th>
                    <th className="text-left text-dark-400 font-medium p-4">状态</th>
                    <th className="text-left text-dark-400 font-medium p-4">日期</th>
                    <th className="text-right text-dark-400 font-medium p-4">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-dark-400">加载中...</td>
                    </tr>
                  ) : paginatedNews.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-dark-400">暂无新闻</td>
                    </tr>
                  ) : (
                    paginatedNews.map(item => (
                      <tr key={item.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4">
                          <img
                            src={item.cover_image}
                            alt={item.title}
                            className="w-16 h-12 object-cover rounded-lg"
                          />
                        </td>
                        <td className="p-4">
                          <p className="text-white font-medium line-clamp-1 max-w-xs">{item.title}</p>
                        </td>
                        <td className="p-4">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.status === 'published'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {item.status === 'published' ? '已发布' : '草稿'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-dark-400 text-sm flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {item.published_at}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/admin/news/edit/${item.id}`}
                              className="p-2 rounded-lg bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <Link
                              to={`/news/${item.id}`}
                              target="_blank"
                              className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <div className="flex items-center gap-2 text-dark-400 text-sm">
                <span>每页</span>
                <select
                  value={pageSize}
                  onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1) }}
                  className="px-2 py-1 rounded-lg bg-dark-800 border border-white/10 text-white text-sm focus:outline-none focus:border-primary-500/50 [&>option]:bg-dark-800 [&>option]:text-dark-100"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <span>条，共 {filteredNews.length} 篇</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => goToPage(1)}
                  disabled={safeCurrentPage === 1}
                  className="px-3 py-2 rounded-lg text-sm text-dark-400 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  首页
                </button>
                <button
                  onClick={() => goToPage(safeCurrentPage - 1)}
                  disabled={safeCurrentPage === 1}
                  className="p-2 rounded-lg text-dark-400 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - safeCurrentPage) <= 1)
                  .reduce<(number | string)[]>((acc, p, i, arr) => {
                    if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push('...')
                    acc.push(p)
                    return acc
                  }, [])
                  .map((p, i) =>
                    typeof p === 'string' ? (
                      <span key={`dots-${i}`} className="px-2 text-dark-500">...</span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => goToPage(p)}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                          p === safeCurrentPage
                            ? 'gradient-bg text-white'
                            : 'text-dark-400 hover:bg-white/5'
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}

                <button
                  onClick={() => goToPage(safeCurrentPage + 1)}
                  disabled={safeCurrentPage === totalPages}
                  className="p-2 rounded-lg text-dark-400 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => goToPage(totalPages)}
                  disabled={safeCurrentPage === totalPages}
                  className="px-3 py-2 rounded-lg text-sm text-dark-400 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  末页
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
