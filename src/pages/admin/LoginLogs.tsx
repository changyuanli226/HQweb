import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Search, Trash2, Menu, X, Tag, LogOut, Eye, LayoutDashboard, ClipboardList, KeyRound, Key, Shield } from 'lucide-react'
import { getLogs, clearLogs, getActionLabel, type LogEntry } from '../../utils/authStorage'

export default function LoginLogs() {
  const navigate = useNavigate()
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) { navigate('/admin/login'); return }
    setLogs(getLogs())
    setLoading(false)
  }, [navigate])

  const handleClear = () => {
    if (confirm('确定要清空所有日志吗？此操作不可恢复。')) {
      clearLogs()
      setLogs([])
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
  }

  const actions = ['all', 'login', 'login_failed', 'create_news', 'edit_news', 'delete_news', 'change_password']

  const filtered = logs.filter(log => {
    const matchSearch = log.operator.includes(search) || log.detail.includes(search) || log.ip.includes(search)
    const matchFilter = filter === 'all' || log.action === filter
    return matchSearch && matchFilter
  })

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
      <aside className={`fixed top-0 left-0 h-full w-64 bg-dark-800 border-r border-white/10 z-40 transform transition-transform duration-200 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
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
          <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5" /><span>数据概览</span>
          </Link>
          <Link to="/admin/news" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Tag className="w-5 h-5" /><span>新闻管理</span>
          </Link>
          <Link to="/admin/login-logs" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-500/10 text-primary-400">
            <ClipboardList className="w-5 h-5" /><span>登录日志</span>
          </Link>
          <Link to="/admin/change-password" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <KeyRound className="w-5 h-5" /><span>修改密码</span>
          </Link>
          <Link to="/admin/api-settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Key className="w-5 h-5" /><span>API 设置</span>
          </Link>
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Eye className="w-5 h-5" /><span>查看网站</span>
          </Link>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-dark-400 hover:bg-red-500/10 hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" /><span>退出登录</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="lg:ml-64 p-6 pt-20 lg:pt-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">操作日志</h2>
              <p className="text-dark-400">登录记录与操作追溯</p>
            </div>
            <button onClick={handleClear} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-all">
              <Trash2 className="w-4 h-4" /> 清空日志
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
              <input
                type="text"
                placeholder="搜索操作人、详情、IP..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800 border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {actions.map(a => (
                <button
                  key={a}
                  onClick={() => setFilter(a)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === a ? 'gradient-bg text-white' : 'bg-white/5 text-dark-400 hover:bg-white/10'
                  }`}
                >
                  {a === 'all' ? '全部' : getActionLabel(a)}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-dark-400 font-medium p-4">时间</th>
                    <th className="text-left text-dark-400 font-medium p-4">操作人</th>
                    <th className="text-left text-dark-400 font-medium p-4">类型</th>
                    <th className="text-left text-dark-400 font-medium p-4">详情</th>
                    <th className="text-left text-dark-400 font-medium p-4">IP</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={5} className="p-8 text-center text-dark-400">加载中...</td></tr>
                  ) : filtered.length === 0 ? (
                    <tr><td colSpan={5} className="p-8 text-center text-dark-400">暂无日志</td></tr>
                  ) : (
                    filtered.map(log => (
                      <tr key={log.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4 text-dark-300 text-sm whitespace-nowrap">
                          {new Date(log.time).toLocaleString('zh-CN')}
                        </td>
                        <td className="p-4">
                          <span className="text-white font-medium">{log.operator}</span>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            log.action === 'login' ? 'bg-emerald-500/10 text-emerald-400' :
                            log.action === 'login_failed' ? 'bg-red-500/10 text-red-400' :
                            log.action === 'delete_news' ? 'bg-red-500/10 text-red-400' :
                            log.action === 'change_password' ? 'bg-yellow-500/10 text-yellow-400' :
                            'bg-primary-500/10 text-primary-400'
                          }`}>
                            {getActionLabel(log.action)}
                          </span>
                        </td>
                        <td className="p-4 text-dark-300 text-sm max-w-xs truncate">{log.detail}</td>
                        <td className="p-4 text-dark-500 text-sm font-mono">{log.ip}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-dark-500 text-sm mt-4 text-center">共 {filtered.length} 条日志</p>
        </div>
      </main>
    </div>
  )
}
