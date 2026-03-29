export interface NewsItem {
  id: string
  title: string
  excerpt: string
  content: string
  cover_image: string
  published_at: string
  views: number
  category: string
  status: 'published' | 'draft'
  author?: string
}

const STORAGE_KEY = 'admin_news'

// 尝试从 API 同步数据到 localStorage（静默，不影响主流程）
function syncFromApi(): void {
  fetch('/api/news')
    .then(res => res.json())
    .then(data => {
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.data))
      }
    })
    .catch(() => {
      // API 不可用时静默降级，使用本地数据
    })
}

// 页面加载时触发一次同步
if (typeof window !== 'undefined') {
  syncFromApi()
}

export function getAllNews(): NewsItem[] {
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) {
    syncFromApi()
    return []
  }
  try { return JSON.parse(data) } catch { return [] }
}

export function getPublishedNews(): NewsItem[] {
  return getAllNews().filter(n => n.status === 'published')
}

export function getNewsById(id: string): NewsItem | undefined {
  return getAllNews().find(n => n.id === id)
}

export function saveNews(newsData: NewsItem): void {
  const all = getAllNews()
  const index = all.findIndex(n => n.id === newsData.id)
  if (index >= 0) {
    all[index] = newsData
  } else {
    all.unshift(newsData)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))

  // 同步推送到 API 服务端
  fetch('/api/news/sync', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ news: all })
  }).catch(() => {})
}

export function deleteNews(id: string): void {
  const all = getAllNews().filter(n => n.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))

  // 同步推送到 API 服务端
  fetch('/api/news/sync', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ news: all })
  }).catch(() => {})
}

export function incrementViews(id: string): void {
  const all = getAllNews()
  const item = all.find(n => n.id === id)
  if (item) {
    item.views = (item.views || 0) + 1
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  }
}
