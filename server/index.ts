import express from 'express'
import cors from 'cors'
import { marked } from 'marked'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { fileURLToPath } from 'url'
import bbqRoutes from './bbqRoutes.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3100

// Middleware
app.use(cors())
app.use(express.json({ limit: '2mb' }))

// ==================== Data Helpers ====================

const DATA_DIR = path.resolve(__dirname, '../data')
const NEWS_FILE = path.join(DATA_DIR, 'news.json')
const CONFIG_FILE = path.join(DATA_DIR, 'config.json')

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  } catch {
    return fallback
  }
}

function writeJson(filePath: string, data: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

function generateApiKey(): string {
  return 'hk_' + crypto.randomBytes(24).toString('hex')
}

// ==================== API Key Auth ====================

function getApiKey(): string {
  const config = readJson<{ apiKey?: string }>(CONFIG_FILE, {})
  if (!config.apiKey) {
    config.apiKey = generateApiKey()
    writeJson(CONFIG_FILE, config)
  }
  return config.apiKey
}

function resetApiKey(): string {
  const config = readJson<{ apiKey?: string }>(CONFIG_FILE, {})
  config.apiKey = generateApiKey()
  writeJson(CONFIG_FILE, config)
  return config.apiKey
}

function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: '缺少 Authorization 头，格式: Bearer <API_KEY>' })
    return
  }
  const key = auth.slice(7)
  if (key !== getApiKey()) {
    res.status(403).json({ error: 'API Key 无效' })
    return
  }
  next()
}

// 管理后台认证（验证前端登录状态）
function adminAuthMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers['x-admin-token']
  if (token !== 'logged_in') {
    res.status(401).json({ error: '未授权，请先登录管理后台' })
    return
  }
  next()
}

// ==================== Markdown → HTML ====================

function markdownToExcerpt(md: string, len = 150): string {
  const plain = md.replace(/[#*_`>\[\]\(\)!|-]/g, '').replace(/\n+/g, ' ').trim()
  return plain.length > len ? plain.slice(0, len) + '...' : plain
}

// ==================== Routes ====================

// 烧烤管理系统 API
app.use('/api/bbq', bbqRoutes)

// POST /api/news/publish — 发布新闻（核心接口）
app.post('/api/news/publish', authMiddleware, (req, res) => {
  try {
    const { title, content_markdown, excerpt, cover_image, category, status } = req.body

    if (!title || !content_markdown) {
      res.status(400).json({ error: 'title 和 content_markdown 为必填字段' })
      return
    }

    const contentHtml = marked.parse(content_markdown) as string
    const categories = ['AI智能体', 'GEO搜索优化', 'AI数字员工', '行业资讯']
    const finalCategory = category && categories.includes(category) ? category : 'AI智能体'

    const newsItem = {
      id: Date.now().toString(),
      title,
      excerpt: excerpt || markdownToExcerpt(content_markdown),
      content: contentHtml,
      cover_image: cover_image || '',
      published_at: status === 'published' ? new Date().toISOString().split('T')[0] : '',
      views: 0,
      category: finalCategory,
      status: (status === 'published' ? 'published' : 'draft') as 'published' | 'draft',
      author: 'OpenClaw API'
    }

    const news = readJson<unknown[]>(NEWS_FILE, [])
    news.unshift(newsItem)
    writeJson(NEWS_FILE, news)

    console.log(`[${new Date().toISOString()}] 新闻发布成功: ${title}`)

    res.json({ success: true, data: newsItem })
  } catch (err) {
    console.error('发布失败:', err)
    res.status(500).json({ error: '服务器内部错误' })
  }
})

// GET /api/news — 获取新闻列表（供前端同步）
app.get('/api/news', (_req, res) => {
  try {
    const news = readJson<unknown[]>(NEWS_FILE, [])
    res.json({ success: true, data: news })
  } catch (err) {
    res.status(500).json({ error: '读取数据失败' })
  }
})

// POST /api/news/sync — 前端推送本地数据到服务端
app.post('/api/news/sync', authMiddleware, (req, res) => {
  try {
    const { news } = req.body
    if (!Array.isArray(news)) {
      res.status(400).json({ error: 'news 必须是数组' })
      return
    }
    writeJson(NEWS_FILE, news)
    res.json({ success: true, message: `同步成功，共 ${news.length} 条` })
  } catch (err) {
    res.status(500).json({ error: '同步失败' })
  }
})

// GET /api/config — 获取 API Key（管理后台用，需管理员认证）
app.get('/api/config', adminAuthMiddleware, (_req, res) => {
  res.json({ apiKey: getApiKey() })
})

// POST /api/config/reset — 重置 API Key（管理后台用，需管理员认证）
app.post('/api/config/reset', adminAuthMiddleware, (_req, res) => {
  const newKey = resetApiKey()
  console.log(`[${new Date().toISOString()}] API Key 已重置`)
  res.json({ success: true, apiKey: newKey })
})

// ==================== Start ====================

app.listen(PORT, () => {
  console.log(`\n🚀 华企智能新闻发布 API 服务已启动`)
  console.log(`   地址: http://localhost:${PORT}`)
  console.log(`   发布接口: POST http://localhost:${PORT}/api/news/publish`)
  console.log(`   API Key: ${getApiKey()}\n`)
})
