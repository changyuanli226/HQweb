import { useState, useEffect } from 'react';
import { financeAPI } from '../../../api/bbq';
import { Finance } from '../../../types/bbq';
import { Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';

export default function FinancePage() {
  const [finances, setFinances] = useState<Finance[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState<string>('');
  const [formData, setFormData] = useState({
    type: '支出' as const,
    category: '原料采购',
    amount: 0,
    remark: '',
    recordDate: new Date().toISOString().split('T')[0]
  });

  const incomeCategories = ['销售收入', '其他收入'];
  const expenseCategories = ['原料采购', '租金', '水电费', '人工费', '调料燃料', '包装用品', '设备维修', '其他支出'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await financeAPI.getAll();
      setFinances(data);
    } catch (error) {
      console.error('加载失败:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await financeAPI.create(formData);
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      alert('操作失败');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('确定删除该记录吗？')) {
      try {
        await financeAPI.delete(id);
        loadData();
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      type: '支出',
      category: '原料采购',
      amount: 0,
      remark: '',
      recordDate: new Date().toISOString().split('T')[0]
    });
  };

  // 统计
  const filteredFinances = filterType 
    ? finances.filter(f => f.type === filterType)
    : finances;
  
  const totalIncome = finances
    .filter(f => f.type === '收入')
    .reduce((sum, f) => sum + f.amount, 0);
  
  const totalExpense = finances
    .filter(f => f.type === '支出')
    .reduce((sum, f) => sum + f.amount, 0);
  
  const netIncome = totalIncome - totalExpense;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">财务管理</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
        >
          <Plus size={20} /> 添加记录
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-green-600 mb-1">
            <TrendingUp size={20} />
            <span className="text-sm">总收入</span>
          </div>
          <div className="text-2xl font-bold text-green-600">¥{totalIncome.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-red-600 mb-1">
            <TrendingDown size={20} />
            <span className="text-sm">总支出</span>
          </div>
          <div className="text-2xl font-bold text-red-600">¥{totalExpense.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <span className="text-sm">净收入</span>
          </div>
          <div className={`text-2xl font-bold ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ¥{netIncome.toFixed(2)}
          </div>
        </div>
      </div>

      {/* 筛选 */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setFilterType('')}
          className={`px-4 py-2 rounded-lg ${!filterType ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700'}`}
        >
          全部
        </button>
        <button
          onClick={() => setFilterType('收入')}
          className={`px-4 py-2 rounded-lg ${filterType === '收入' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'}`}
        >
          收入
        </button>
        <button
          onClick={() => setFilterType('支出')}
          className={`px-4 py-2 rounded-lg ${filterType === '支出' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'}`}
        >
          支出
        </button>
      </div>

      {/* 财务记录列表 */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">分类</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">金额</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">备注</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredFinances.slice().reverse().map(record => (
              <tr key={record.id}>
                <td className="px-6 py-4 text-gray-900">{record.recordDate}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    record.type === '收入' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {record.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{record.category}</td>
                <td className={`px-6 py-4 font-semibold ${
                  record.type === 'income' || record.type === '收入' 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {record.type === '收入' ? '+' : '-'}¥{record.amount}
                </td>
                <td className="px-6 py-4 text-gray-600">{record.remark || '-'}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(record.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredFinances.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  暂无财务记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 添加记录弹窗 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">添加财务记录</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData({ 
                      ...formData, 
                      type: e.target.value as '收入' | '支出',
                      category: e.target.value === '收入' ? '销售收入' : '原料采购'
                    })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="收入">收入</option>
                    <option value="支出">支出</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    {(formData.type === '收入' ? incomeCategories : expenseCategories).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">金额 (元)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
                  <input
                    type="date"
                    required
                    value={formData.recordDate}
                    onChange={e => setFormData({ ...formData, recordDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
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
