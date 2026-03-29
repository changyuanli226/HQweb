import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import AdminLogin from './pages/admin/Login'
import AdminNewsList from './pages/admin/NewsList'
import AdminNewsEdit from './pages/admin/NewsEdit'
import AdminDashboard from './pages/admin/Dashboard'
import AdminLoginLogs from './pages/admin/LoginLogs'
import AdminChangePassword from './pages/admin/ChangePassword'
import AdminApiSettings from './pages/admin/ApiSettings'
import BBLayout from './components/bbq/BBLayout'
import Inventory from './pages/admin/bbq/Inventory'
import Purchase from './pages/admin/bbq/Purchase'
import Sales from './pages/admin/bbq/Sales'
import Finance from './pages/admin/bbq/Finance'
import Statistics from './pages/admin/bbq/Statistics'
import Work from './pages/admin/bbq/Work'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-900 text-dark-50">
        {/* 前台页面带 Header/Footer */}
        <Routes>
          <Route path="/admin/*" element={null} />
          <Route path="/*" element={<><Header /><main><Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
          </Routes></main><Footer /></>} />
        </Routes>

        {/* 管理后台独立路由 */}
        <Routes>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/news" element={<AdminNewsList />} />
          <Route path="/admin/news/edit" element={<AdminNewsEdit />} />
          <Route path="/admin/news/edit/:id" element={<AdminNewsEdit />} />
          <Route path="/admin/login-logs" element={<AdminLoginLogs />} />
          <Route path="/admin/change-password" element={<AdminChangePassword />} />
          <Route path="/admin/api-settings" element={<AdminApiSettings />} />
          
          {/* 烧烤管理系统 */}
          <Route path="/admin/bbq" element={<Navigate to="/admin/bbq/inventory" replace />} />
          <Route path="/admin/bbq/inventory" element={<BBLayout><Inventory /></BBLayout>} />
          <Route path="/admin/bbq/purchase" element={<BBLayout><Purchase /></BBLayout>} />
          <Route path="/admin/bbq/sales" element={<BBLayout><Sales /></BBLayout>} />
          <Route path="/admin/bbq/finance" element={<BBLayout><Finance /></BBLayout>} />
          <Route path="/admin/bbq/statistics" element={<BBLayout><Statistics /></BBLayout>} />
          <Route path="/admin/bbq/work" element={<BBLayout><Work /></BBLayout>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
