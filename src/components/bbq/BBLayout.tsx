import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Package,
  ShoppingCart,
  Receipt,
  DollarSign,
  BarChart3,
  Clock,
  Menu,
  X,
  Flame
} from 'lucide-react';

interface BBLayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { path: '/admin/bbq/inventory', icon: Package, label: '库存管理' },
  { path: '/admin/bbq/purchase', icon: ShoppingCart, label: '进货管理' },
  { path: '/admin/bbq/sales', icon: Receipt, label: '销售管理' },
  { path: '/admin/bbq/finance', icon: DollarSign, label: '财务管理' },
  { path: '/admin/bbq/statistics', icon: BarChart3, label: '统计分析' },
  { path: '/admin/bbq/work', icon: Clock, label: '出摊统计' },
];

export default function BBLayout({ children }: BBLayoutProps) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 侧边栏 */}
      <aside
        className={`${sidebarOpen ? 'w-56' : 'w-20'} bg-gradient-to-b from-orange-600 to-orange-700 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-orange-500/30">
          <div className="flex items-center gap-2">
            <Flame className="w-8 h-8 text-yellow-300" />
            {sidebarOpen && (
              <span className="font-bold text-lg">烧烤管理系统</span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-orange-500/30 rounded"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* 菜单 */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'text-orange-100 hover:bg-orange-500/30'
                    }`}
                  >
                    <item.icon size={20} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 返回主后台 */}
        <div className="p-4 border-t border-orange-500/30">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-orange-100 hover:text-white text-sm"
          >
            <span>← 返回管理后台</span>
          </Link>
        </div>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
