import { useState, useEffect } from 'react';
import { statisticsAPI } from '../../../api/bbq';
import { Statistics } from '../../../types/bbq';
import { TrendingUp, TrendingDown, DollarSign, Percent, ShoppingCart, Calendar } from 'lucide-react';

export default function StatisticsPage() {
  const [stats, setStats] = useState<Statistics | null>(null);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    loadData();
  }, [dateRange.startDate, dateRange.endDate]);

  const loadData = async () => {
    try {
      const data = await statisticsAPI.get(dateRange.startDate || undefined, dateRange.endDate || undefined);
      setStats(data);
    } catch (error) {
      console.error('加载失败:', error);
    }
  };

  const setQuickRange = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    setDateRange({
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    });
  };

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">统计分析</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setDateRange({ startDate: '', endDate: '' })}
            className={`px-3 py-1.5 rounded-lg text-sm ${!dateRange.startDate ? 'bg-orange-600 text-white' : 'bg-gray-100'}`}
          >
            全部
          </button>
          <button
            onClick={() => setQuickRange(7)}
            className={`px-3 py-1.5 rounded-lg text-sm ${dateRange.startDate && dateRange.endDate ? 'bg-gray-100' : ''}`}
          >
            最近7天
          </button>
          <button
            onClick={() => setQuickRange(30)}
            className="px-3 py-1.5 rounded-lg text-sm bg-gray-100"
          >
            最近30天
          </button>
          <button
            onClick={() => setQuickRange(90)}
            className="px-3 py-1.5 rounded-lg text-sm bg-gray-100"
          >
            最近90天
          </button>
        </div>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <DollarSign size={18} />
            <span className="text-sm">总收入</span>
          </div>
          <div className="text-2xl font-bold text-green-600">¥{stats.totalRevenue.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <TrendingDown size={18} />
            <span className="text-sm">总成本</span>
          </div>
          <div className="text-2xl font-bold text-red-600">¥{stats.totalCost.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <TrendingUp size={18} />
            <span className="text-sm">总利润</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">¥{stats.totalProfit.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Percent size={18} />
            <span className="text-sm">利润率</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{stats.profitRate.toFixed(1)}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 每日销售趋势 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">每日销售趋势</h3>
          {stats.dailySales.length > 0 ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {stats.dailySales.slice().reverse().slice(0, 10).map(day => (
                <div key={day.date} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-600">{day.date}</span>
                  <div className="flex gap-4 text-sm">
                    <span className="text-gray-500">{day.orderCount}单</span>
                    <span className="text-green-600">¥{day.revenue.toFixed(2)}</span>
                    <span className={day.profit >= 0 ? 'text-orange-600' : 'text-red-600'}>
                      利润: ¥{day.profit.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">暂无数据</div>
          )}
        </div>

        {/* 畅销原料 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">畅销原料 TOP10</h3>
          {stats.topIngredients.length > 0 ? (
            <div className="space-y-2">
              {stats.topIngredients.map((item, index) => (
                <div key={item.ingredientId} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                  <span className="w-6 h-6 flex items-center justify-center bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="flex-1 font-medium text-gray-800">{item.ingredientName}</span>
                  <span className="text-gray-500">{item.saleCount}份</span>
                  <span className="text-green-600 font-medium">¥{item.saleAmount.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">暂无数据</div>
          )}
        </div>

        {/* 月度对比 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">月度对比</h3>
          {stats.monthlyComparison.length > 0 ? (
            <div className="space-y-2">
              {stats.monthlyComparison.slice().reverse().map(month => (
                <div key={month.month} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm font-medium text-gray-800">{month.month}</span>
                  <div className="flex gap-4 text-sm">
                    <span className="text-green-600">收入: ¥{month.revenue.toFixed(2)}</span>
                    <span className="text-orange-600">利润: ¥{month.profit.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">暂无数据</div>
          )}
        </div>

        {/* 出摊统计 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">出摊统计</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Calendar size={24} className="mx-auto text-orange-600 mb-2" />
              <div className="text-2xl font-bold text-orange-600">{stats.workStats.totalWorkDays}</div>
              <div className="text-sm text-gray-500">出摊天数</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <ShoppingCart size={24} className="mx-auto text-blue-600 mb-2" />
              <div className="text-2xl font-bold text-blue-600">{stats.workStats.totalWorkHours}</div>
              <div className="text-sm text-gray-500">总时长(小时)</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <TrendingUp size={24} className="mx-auto text-green-600 mb-2" />
              <div className="text-2xl font-bold text-green-600">{stats.workStats.avgWorkHours}</div>
              <div className="text-sm text-gray-500">平均时长(小时)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
