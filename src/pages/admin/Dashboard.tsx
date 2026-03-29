import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Menu, X, Tag, LogOut, Eye, LayoutDashboard, ClipboardList, KeyRound, Key, Plus, Edit, Trash2, Users, Eye as EyeIcon, FileText, TrendingUp, Globe, Calendar, Flame } from 'lucide-react'
import { getTodayStats, getRecentStats, getTotalStats, getTopPages, getTopReferrers, getNewsCount, getLogs, type LogEntry } from '../../utils/authStorage'

export default function Dashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [todayStats, setTodayStats] = useState<{ pv: number; uv: number } | null>(null)
  const [totalStats, setTotalStats] = useState({ totalPv: 0, totalUv: 0 })
  const [recentStats, setRecentStats] = useState<{ date: string; pv: number; uv: number }[]>([])
  const [topPages, setTopPages] = useState<{ page: string; count: number }[]>([])
  const [topReferrers, setTopReferrers] = useState<{ referrer: string; count: number }[]>([])
  const [newsCount, setNewsCount] = useState(0)
  const [recentLogs, setRecentLogs] = useState<LogEntry[]>([])

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) { navigate('/admin/login'); return }
    setTodayStats(getTodayStats())
    setTotalStats(getTotalStats())
    setRecentStats(getRecentStats(7))
    setTopPages(getTopPages(5))
    setTopReferrers(getTopReferrers(5))
    setNewsCount(getNewsCount())
    setRecentLogs(getLogs().slice(0, 5))
    setLoading(false)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
  }

  const maxPv = Math.max(...recentStats.map(d => d.pv), 1)

  const pageLabel = (p: string) => {
    const map: Record<string, string> = {
      '/': '首页', '/about': '关于我们', '/services': '服务项目',
      '/contact': '联系我们', '/news': '行业动态',
      '/admin/login': '后台登录', '/admin/news': '新闻管理', '/admin/dashboard': '数据概览'
    }
    return map[p] || p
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
          <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-500/10 text-primary-400">
            <LayoutDashboard className="w-5 h-5" /><span>数据概览</span>
          </Link>
          <Link to="/admin/bbq" className="flex items-center gap-3 px-4 py-3 rounded-xl text-orange-400 hover:bg-orange-500/10 transition-colors">
            <Flame className="w-5 h-5" /><span>烧烤管理系统</span>
          </Link>
          <Link to="/admin/news" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Tag className="w-5 h-5" /><span>新闻管理</span>
          </Link>
          <Link to="/admin/login-logs" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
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
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">数据概览</h2>
            <p className="text-dark-400">网站访问统计与管理概况</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <div key={i} className="bg-dark-800 rounded-2xl border border-white/10 p-6 animate-pulse"><div className="h-16 bg-white/5 rounded" /></div>)}
            </div>
          ) : (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/10"><EyeIcon className="w-5 h-5 text-blue-400" /></div>
                    <span className="text-dark-400 text-sm">今日 PV</span>
                  </div>
                  <p className="text-3xl font-bold text-white">{todayStats?.pv || 0}</p>
                </div>
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10"><Users className="w-5 h-5 text-emerald-400" /></div>
                    <span className="text-dark-400 text-sm">今日 UV</span>
                  </div>
                  <p className="text-3xl font-bold text-white">{todayStats?.uv || 0}</p>
                </div>
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-violet-500/10"><TrendingUp className="w-5 h-5 text-violet-400" /></div>
                    <span className="text-dark-400 text-sm">总访问量</span>
                  </div>
                  <p className="text-3xl font-bold text-white">{totalStats.totalPv}</p>
                </div>
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary-500/10"><FileText className="w-5 h-5 text-primary-400" /></div>
                    <span className="text-dark-400 text-sm">新闻总数</span>
                  </div>
                  <p className="text-3xl font-bold text-white">{newsCount}</p>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* 7-day Trend */}
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary-400" /> 最近7天访问趋势
                  </h3>
                  {recentStats.length === 0 ? (
                    <p className="text-dark-500 text-sm text-center py-8">暂无访问数据</p>
                  ) : (
                    <div className="flex items-end gap-2 h-40">
                      {recentStats.map(d => (
                        <div key={d.date} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-dark-400 text-xs">{d.pv}</span>
                          <div className="w-full rounded-t-lg gradient-bg transition-all" style={{ height: `${Math.max((d.pv / maxPv) * 120, 4)}px` }} />
                          <span className="text-dark-500 text-xs">{d.date.slice(5)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Top Pages */}
                <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                  <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary-400" /> 热门页面 TOP5
                  </h3>
                  {topPages.length === 0 ? (
                    <p className="text-dark-500 text-sm text-center py-8">暂无数据</p>
                  ) : (
                    <div className="space-y-4">
                      {topPages.map((p, i) => (
                        <div key={p.page} className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i < 3 ? 'gradient-bg text-white' : 'bg-white/10 text-dark-400'}`}>
                            {i + 1}
                          </span>
                          <span className="text-dark-300 text-sm flex-1">{pageLabel(p.page)}</span>
                          <span className="text-white font-semibold text-sm">{p.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Logs */}
              <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary-400" /> 最近操作
                  </h3>
                  <Link to="/admin/login-logs" className="text-primary-400 text-sm hover:text-primary-300">查看全部</Link>
                </div>
                {recentLogs.length === 0 ? (
                  <p className="text-dark-500 text-sm text-center py-8">暂无操作日志</p>
                ) : (
                  <div className="space-y-3">
                    {recentLogs.map(log => {
                      const actionLabel: Record<string, string> = {
                        login: '登录成功', login_failed: '登录失败', create_news: '创建新闻',
                        edit_news: '编辑新闻', delete_news: '删除新闻', change_password: '修改密码'
                      }
                      const label = actionLabel[log.action] || log.action
                      return (
                        <div key={log.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                            log.action === 'login' ? 'bg-emerald-500/10 text-emerald-400' :
                            log.action === 'login_failed' ? 'bg-red-500/10 text-red-400' :
                            'bg-primary-500/10 text-primary-400'
                          }`}>
                            {label}
                          </span>
                          <span className="text-dark-300 text-sm flex-1 truncate">{log.detail}</span>
                          <span className="text-dark-500 text-xs whitespace-nowrap">{new Date(log.time).toLocaleString('zh-CN')}</span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
