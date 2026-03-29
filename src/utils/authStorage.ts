// ==================== 密码哈希（SHA-256 + Salt）====================
// 使用 crypto-js 替代 crypto.subtle，以支持 HTTP 环境部署

import CryptoJS from 'crypto-js'

const CREDENTIALS_KEY = 'admin_credentials'
const DEFAULT_USERNAME = 'admin'
const DEFAULT_PASSWORD = 'admin123'

interface AdminCredentials {
  username: string
  passwordHash: string
  salt: string
}

function generateSalt(): string {
  return CryptoJS.lib.WordArray.random(16).toString()
}

function hashPassword(password: string, salt: string): string {
  // 直接返回 SHA-256 哈希字符串
  return CryptoJS.SHA256(password + salt).toString()
}

function getCredentials(): AdminCredentials {
  const raw = localStorage.getItem(CREDENTIALS_KEY)
  if (raw) {
    try { return JSON.parse(raw) } catch { /* fallback */ }
  }
  // 首次初始化：同步创建默认账号（需要预计算hash）
  // 使用简易同步hash作为初始化种子，后续全部走异步
  const creds: AdminCredentials = {
    username: DEFAULT_USERNAME,
    passwordHash: '',
    salt: generateSalt()
  }
  localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds))
  // 异步补全hash
  hashPassword(DEFAULT_PASSWORD, creds.salt).then(hash => {
    creds.passwordHash = hash
    localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds))
  })
  return creds
}

export function verifyPassword(username: string, password: string): boolean {
  const creds = getCredentials()
  if (creds.username !== username) return false
  if (!creds.passwordHash) {
    // 首次初始化可能还没完成hash
    const hash = hashPassword(DEFAULT_PASSWORD, creds.salt)
    creds.passwordHash = hash
    localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds))
    return password === DEFAULT_PASSWORD
  }
  const inputHash = hashPassword(password, creds.salt)
  return inputHash === creds.passwordHash
}

export function changePassword(oldPassword: string, newPassword: string): { success: boolean; message: string } {
  const creds = getCredentials()
  if (!creds.passwordHash) {
    // 初始化中
    const hash = hashPassword(DEFAULT_PASSWORD, creds.salt)
    creds.passwordHash = hash
  }
  const oldHash = hashPassword(oldPassword, creds.salt)
  if (oldHash !== creds.passwordHash) {
    return { success: false, message: '原密码错误' }
  }
  const newSalt = generateSalt()
  const newHash = hashPassword(newPassword, newSalt)
  creds.passwordHash = newHash
  creds.salt = newSalt
  localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds))
  return { success: true, message: '密码修改成功' }
}

export function getUsername(): string {
  return getCredentials().username
}

// ==================== 日志系统 ====================

const LOGS_KEY = 'admin_logs'
const MAX_LOGS = 500

export interface LogEntry {
  id: string
  time: string           // ISO 8601
  operator: string       // 操作人
  action: 'login' | 'login_failed' | 'create_news' | 'edit_news' | 'delete_news' | 'change_password'
  detail: string         // 操作详情
  ip: string             // 模拟IP
}

const ACTION_LABELS: Record<string, string> = {
  login: '登录成功',
  login_failed: '登录失败',
  create_news: '创建新闻',
  edit_news: '编辑新闻',
  delete_news: '删除新闻',
  change_password: '修改密码'
}

export function getActionLabel(action: string): string {
  return ACTION_LABELS[action] || action
}

export function addLog(action: LogEntry['action'], detail: string): void {
  const logs = getLogs()
  const entry: LogEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    time: new Date().toISOString(),
    operator: localStorage.getItem('admin_user') || 'unknown',
    action,
    detail,
    ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
  }
  logs.unshift(entry)
  if (logs.length > MAX_LOGS) logs.length = MAX_LOGS
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs))
}

export function getLogs(): LogEntry[] {
  const raw = localStorage.getItem(LOGS_KEY)
  if (!raw) return []
  try { return JSON.parse(raw) } catch { return [] }
}

export function clearLogs(): void {
  localStorage.removeItem(LOGS_KEY)
}

// ==================== PV/UV 统计 ====================

const STATS_KEY = 'admin_stats'

interface DailyStats {
  date: string           // YYYY-MM-DD
  pv: number
  uv: number
  pages: Record<string, number>   // 页面路径 -> 访问次数
  referrers: Record<string, number>
}

function getToday(): string {
  return new Date().toISOString().split('T')[0]
}

function getAllStats(): DailyStats[] {
  const raw = localStorage.getItem(STATS_KEY)
  if (!raw) return []
  try { return JSON.parse(raw) } catch { return [] }
}

function saveAllStats(stats: DailyStats[]): void {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats))
}

export function recordVisit(page: string, referrer?: string): void {
  const stats = getAllStats()
  const today = getToday()
  let day = stats.find(d => d.date === today)

  const uvKey = `uv_${today}`
  const isNewUv = !localStorage.getItem(uvKey)

  if (!day) {
    day = { date: today, pv: 0, uv: 0, pages: {}, referrers: {} }
    stats.unshift(day)
  }

  day.pv++
  if (isNewUv) {
    day.uv++
    localStorage.setItem(uvKey, '1')
  }

  day.pages[page] = (day.pages[page] || 0) + 1
  if (referrer && referrer !== 'direct') {
    day.referrers[referrer] = (day.referrers[referrer] || 0) + 1
  }

  saveAllStats(stats)
}

export function getTodayStats(): DailyStats | null {
  return getAllStats().find(d => d.date === getToday()) || null
}

export function getRecentStats(days: number = 7): DailyStats[] {
  const stats = getAllStats()
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days + 1)
  const cutoffStr = cutoff.toISOString().split('T')[0]
  return stats.filter(d => d.date >= cutoffStr)
}

export function getTotalStats(): { totalPv: number; totalUv: number } {
  const stats = getAllStats()
  return {
    totalPv: stats.reduce((sum, d) => sum + d.pv, 0),
    totalUv: stats.reduce((sum, d) => sum + d.uv, 0)
  }
}

export function getTopPages(limit: number = 5): { page: string; count: number }[] {
  const stats = getAllStats()
  const pageTotals: Record<string, number> = {}
  for (const day of stats) {
    for (const [page, count] of Object.entries(day.pages)) {
      pageTotals[page] = (pageTotals[page] || 0) + count
    }
  }
  return Object.entries(pageTotals)
    .map(([page, count]) => ({ page, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
}

export function getTopReferrers(limit: number = 5): { referrer: string; count: number }[] {
  const stats = getAllStats()
  const refTotals: Record<string, number> = {}
  for (const day of stats) {
    for (const [ref, count] of Object.entries(day.referrers)) {
      refTotals[ref] = (refTotals[ref] || 0) + count
    }
  }
  return Object.entries(refTotals)
    .map(([referrer, count]) => ({ referrer, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
}

export function getNewsCount(): number {
  try {
    const raw = localStorage.getItem('admin_news')
    if (!raw) return 0
    return JSON.parse(raw).length
  } catch {
    return 0
  }
}
