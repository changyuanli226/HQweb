import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Copy, Check, RefreshCw, Eye, EyeOff, AlertCircle, Terminal, Tag, LogOut, Menu, X, LayoutDashboard, ClipboardList, KeyRound } from 'lucide-react'

export default function ApiSettings() {
  const navigate = useNavigate()
  const [apiKey, setApiKey] = useState('')
  const [loading, setLoading] = useState(true)
  const [showKey, setShowKey] = useState(false)
  const [copied, setCopied] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) { navigate('/admin/login'); return }
    fetchApiKey()
  }, [navigate])

  const fetchApiKey = async () => {
    try {
      const res = await fetch('/api/config', {
        headers: { 'X-Admin-Token': localStorage.getItem('admin_token') || '' }
      })
      if (!res.ok) {
        if (res.status === 401) {
          setError('登录已过期，请重新登录')
          navigate('/admin/login')
          return
        }
        throw new Error(`HTTP ${res.status}`)
      }
      const data = await res.json()
      setApiKey(data.apiKey || '')
      setError('')
    } catch (err) {
      setError('API 服务未启动，请在 server 目录执行 npm install && npm start')
      setApiKey('')
    }
    setLoading(false)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(apiKey)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const textarea = document.createElement('textarea')
      textarea.value = apiKey
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleReset = async () => {
    if (!confirm('重置 API Key 后，OpenClaw 需要更新配置才能继续使用。确定要重置吗？')) return
    setResetting(true)
    try {
      const res = await fetch('/api/config/reset', {
        method: 'POST',
        headers: { 'X-Admin-Token': localStorage.getItem('admin_token') || '' }
      })
      const data = await res.json()
      if (data.success) {
        setApiKey(data.apiKey)
      }
    } catch {
      alert('重置失败，请检查 API 服务是否运行')
    }
    setResetting(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    navigate('/admin/login')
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
          <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5" /><span>数据概览</span>
          </Link>
          <Link to="/admin/news" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Tag className="w-5 h-5" /><span>新闻管理</span>
          </Link>
          <Link to="/admin/login-logs" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <ClipboardList className="w-5 h-5" /><span>登录日志</span>
          </Link>
          <Link to="/admin/api-settings" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-500/10 text-primary-400">
            <KeyRound className="w-5 h-5" /><span>API 设置</span>
          </Link>
          <Link to="/admin/change-password" className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark-400 hover:bg-white/5 hover:text-white transition-colors">
            <Eye className="w-5 h-5" /><span>修改密码</span>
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
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">API 设置</h2>
            <p className="text-dark-400">管理 OpenClaw 对接的 API Key</p>
          </div>

          {/* API Key Card */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6 mb-6">
            <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-primary-400" />
              API Key
            </h3>
            <p className="text-dark-400 text-sm mb-4">
              OpenClaw 调用发布接口时需要在请求头中携带此 Key
            </p>

            {loading ? (
              <div className="animate-pulse h-12 bg-white/5 rounded-xl" />
            ) : error ? (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 font-mono text-sm">
                  {showKey ? (
                    <span className="text-primary-400">{apiKey}</span>
                  ) : (
                    <span className="text-dark-400">
                      {apiKey.slice(0, 6)}{'*'.repeat(Math.max(0, apiKey.length - 10))}{apiKey.slice(-4)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-dark-400 hover:text-white hover:bg-white/10 transition-all"
                  title={showKey ? '隐藏' : '显示'}
                >
                  {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleCopy}
                  className={`p-3 rounded-xl border transition-all ${
                    copied
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-dark-400 hover:text-white hover:bg-white/10'
                  }`}
                  title="复制"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
                <button
                  onClick={handleReset}
                  disabled={resetting}
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all disabled:opacity-50"
                  title="重置"
                >
                  <RefreshCw className={`w-5 h-5 ${resetting ? 'animate-spin' : ''}`} />
                </button>
              </div>
            )}
          </div>

          {/* API Usage */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6 mb-6">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary-400" />
              接口调用说明
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-dark-300 text-sm mb-2">发布接口：</p>
                <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                  <p className="text-emerald-400">POST</p>
                  <p className="text-dark-300 mt-1">/api/news/publish</p>
                </div>
              </div>

              <div>
                <p className="text-dark-300 text-sm mb-2">请求头：</p>
                <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm">
                  <p><span className="text-violet-400">Authorization:</span> <span className="text-dark-300">Bearer {apiKey.slice(0, 12)}...</span></p>
                  <p><span className="text-violet-400">Content-Type:</span> <span className="text-dark-300">application/json</span></p>
                </div>
              </div>

              <div>
                <p className="text-dark-300 text-sm mb-2">请求体示例：</p>
                <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm overflow-x-auto">
                  <pre className="text-dark-300">{`{
  "title": "文章标题",
  "content_markdown": "## 正文\\n内容...",
  "excerpt": "文章摘要（选填）",
  "cover_image": "https://...（选填）",
  "category": "AI智能体（选填）",
  "status": "published"
}`}</pre>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">title 必填</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">content_markdown 必填</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">excerpt 选填（自动截取）</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">cover_image 选填</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">category 选填（默认 AI智能体）</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-dark-400">status 选填（默认 published）</span>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="bg-dark-800 rounded-2xl border border-white/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium text-sm mb-1">注意事项</p>
                <ul className="text-dark-400 text-sm space-y-1">
                  <li>- API 服务需单独启动：<code className="px-1.5 py-0.5 rounded bg-white/5 text-primary-400">cd server &amp;&amp; npm install &amp;&amp; npm start</code></li>
                  <li>- OpenClaw 定时调用时，确保 API 服务正在运行</li>
                  <li>- 重置 API Key 后需及时更新 OpenClaw 配置</li>
                  <li>- 生产部署建议使用 PM2：<code className="px-1.5 py-0.5 rounded bg-white/5 text-primary-400">pm2 start server/ecosystem.config.cjs</code></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
