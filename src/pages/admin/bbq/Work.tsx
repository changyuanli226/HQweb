import { useState, useEffect } from 'react';
import { workRecordAPI } from '../../../api/bbq';
import { WorkRecord } from '../../../types/bbq';
import { Plus, Trash2, Clock, Calendar, MapPin, Cloud } from 'lucide-react';

export default function WorkPage() {
  const [records, setRecords] = useState<WorkRecord[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<WorkRecord | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '17:00',
    endTime: '23:00',
    location: '',
    weather: '',
    remark: ''
  });

  const weatherOptions = ['晴', '多云', '阴', '小雨', '大雨', '雪', '风大'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await workRecordAPI.getAll();
      setRecords(data);
    } catch (error) {
      console.error('加载失败:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await workRecordAPI.update(editingItem.id, formData);
      } else {
        await workRecordAPI.create(formData);
      }
      setShowModal(false);
      setEditingItem(null);
      resetForm();
      loadData();
    } catch (error) {
      alert('操作失败');
    }
  };

  const handleEdit = (item: WorkRecord) => {
    setEditingItem(item);
    setFormData({
      date: item.date,
      startTime: item.startTime,
      endTime: item.endTime,
      location: item.location || '',
      weather: item.weather || '',
      remark: item.remark || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('确定删除该出摊记录吗？')) {
      try {
        await workRecordAPI.delete(id);
        loadData();
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      startTime: '17:00',
      endTime: '23:00',
      location: '',
      weather: '',
      remark: ''
    });
  };

  const openAddModal = () => {
    resetForm();
    setEditingItem(null);
    setShowModal(true);
  };

  // 统计
  const totalDays = records.length;
  const totalHours = records.reduce((sum, r) => sum + r.duration, 0);
  const avgHours = totalDays > 0 ? totalHours / totalDays : 0;

  // 按星期统计
  const weekStats: Record<string, { days: number; hours: number }> = {};
  records.forEach(r => {
    const date = new Date(r.date);
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekDay = weekDays[date.getDay()];
    if (!weekStats[weekDay]) {
      weekStats[weekDay] = { days: 0, hours: 0 };
    }
    weekStats[weekDay].days++;
    weekStats[weekDay].hours += r.duration;
  });

  // 按天气统计
  const weatherStats: Record<string, number> = {};
  records.forEach(r => {
    if (r.weather) {
      weatherStats[r.weather] = (weatherStats[r.weather] || 0) + r.duration;
    }
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">出摊统计</h1>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
        >
          <Plus size={20} /> 记录出摊
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Calendar size={18} />
            <span className="text-sm">出摊天数</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">{totalDays} 天</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <Clock size={18} />
            <span className="text-sm">总时长</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{totalHours.toFixed(1)} 小时</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-500 mb-1">
            <span className="text-sm">平均时长</span>
          </div>
          <div className="text-2xl font-bold text-green-600">{avgHours.toFixed(1)} 小时/天</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* 按星期统计 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">按星期统计</h3>
          <div className="space-y-2">
            {Object.entries(weekStats).map(([day, data]) => (
              <div key={day} className="flex items-center justify-between">
                <span className="text-gray-600">{day}</span>
                <div className="flex gap-4 text-sm">
                  <span className="text-orange-600">{data.days}天</span>
                  <span className="text-blue-600">{data.hours.toFixed(1)}小时</span>
                </div>
              </div>
            ))}
            {Object.keys(weekStats).length === 0 && (
              <div className="text-gray-500 text-center py-4">暂无数据</div>
            )}
          </div>
        </div>

        {/* 按天气统计 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">按天气统计</h3>
          <div className="space-y-2">
            {Object.entries(weatherStats).map(([weather, hours]) => (
              <div key={weather} className="flex items-center justify-between">
                <span className="text-gray-600">{weather}</span>
                <span className="text-blue-600">{hours.toFixed(1)}小时</span>
              </div>
            ))}
            {Object.keys(weatherStats).length === 0 && (
              <div className="text-gray-500 text-center py-4">暂无数据</div>
            )}
          </div>
        </div>

        {/* 效率分析 */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-4">效率分析</h3>
          <div className="space-y-2">
            {Object.entries(weekStats)
              .sort((a, b) => b[1].hours - a[1].hours)
              .slice(0, 3)
              .map(([day, data], index) => (
                <div key={day} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 flex items-center justify-center bg-orange-100 text-orange-600 rounded text-xs font-medium">
                      {index + 1}
                    </span>
                    <span className="text-gray-600">{day}</span>
                  </div>
                  <span className="text-green-600">{data.hours.toFixed(1)}小时</span>
                </div>
              ))}
            {Object.keys(weekStats).length === 0 && (
              <div className="text-gray-500 text-center py-4">暂无数据</div>
            )}
          </div>
        </div>
      </div>

      {/* 出摊记录列表 */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">时间</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">时长</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">地点</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">天气</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">备注</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {records.slice().reverse().map(record => (
              <tr key={record.id}>
                <td className="px-6 py-4 text-gray-900 font-medium">{record.date}</td>
                <td className="px-6 py-4 text-gray-600">
                  {record.startTime} - {record.endTime}
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-sm">
                    {record.duration}小时
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {record.location ? (
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {record.location}
                    </span>
                  ) : '-'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {record.weather ? (
                    <span className="flex items-center gap-1">
                      <Cloud size={14} /> {record.weather}
                    </span>
                  ) : '-'}
                </td>
                <td className="px-6 py-4 text-gray-600">{record.remark || '-'}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(record)}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Clock size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  暂无出摊记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 添加/编辑弹窗 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">{editingItem ? '编辑出摊记录' : '记录出摊'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">出摊日期</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">开始时间</label>
                  <input
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结束时间</label>
                  <input
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={e => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">出摊地点</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">天气</label>
                  <select
                    value={formData.weather}
                    onChange={e => setFormData({ ...formData, weather: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">请选择</option>
                    {weatherOptions.map(w => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
                <input
                  type="text"
                  value={formData.remark}
                  onChange={e => setFormData({ ...formData, remark: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
