import { Link } from 'react-router-dom'
import { Brain, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                华企<span className="gradient-text">网络</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed">
              专注于AI智能体定制与开发，助力企业数字化转型升级，让AI技术真正赋能商业增长。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">快速导航</h4>
            <ul className="space-y-3">
              {[
                { name: '首页', path: '/' },
                { name: '关于我们', path: '/about' },
                { name: '产品服务', path: '/services' },
                { name: '行业动态', path: '/news' },
                { name: '联系我们', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">核心服务</h4>
            <ul className="space-y-3">
              {['AI智能体定制', 'GEO搜索优化', 'AI数字员工', '企业AI解决方案'].map((item) => (
                <li key={item}>
                  <span className="text-dark-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">联系我们</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-dark-400 text-sm">
                <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                400-888-9999
              </li>
              <li className="flex items-center gap-3 text-dark-400 text-sm">
                <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                contact@huaqi.com
              </li>
              <li className="flex items-start gap-3 text-dark-400 text-sm">
                <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                中国 · 深圳 · 南山区科技园
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © 2026 华企智能科技有限公司 · 版权所有
          </p>
          <div className="flex items-center gap-6">
            <span className="text-dark-500 text-sm">粤ICP备XXXXXXXX号</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
