import { useState, useEffect } from 'react';
import { purchaseAPI, ingredientAPI } from '../../../api/bbq';
import { Purchase, Ingredient } from '../../../types/bbq';
import { Plus, Trash2 } from 'lucide-react';

export default function PurchasePage() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    ingredientId: '',
    quantity: 1,
    unitPrice: 0,
    supplier: '',
    remark: '',
    purchaseDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [purchasesData, ingredientsData] = await Promise.all([
        purchaseAPI.getAll(),
        ingredientAPI.getAll()
      ]);
      setPurchases(purchasesData);
      setIngredients(ingredientsData);
    } catch (error) {
      console.error('加载失败:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await purchaseAPI.create(formData);
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error: any) {
      alert(error.message || '操作失败');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('确定删除该进货记录吗？库存将被恢复。')) {
      try {
        await purchaseAPI.delete(id);
        loadData();
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      ingredientId: '',
      quantity: 1,
      unitPrice: 0,
      supplier: '',
      remark: '',
      purchaseDate: new Date().toISOString().split('T')[0]
    });
  };

  const selectedIngredient = ingredients.find(i => i.id === formData.ingredientId);

  // 统计
  const totalAmount = purchases.reduce((sum, p) => sum + p.totalAmount, 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">进货管理</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
        >
          <Plus size={20} /> 添加进货
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">进货总次数</div>
          <div className="text-2xl font-bold text-gray-800">{purchases.length} 次</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">进货总金额</div>
          <div className="text-2xl font-bold text-orange-600">¥{totalAmount.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">涉及原料种类</div>
          <div className="text-2xl font-bold text-gray-800">
            {new Set(purchases.map(p => p.ingredientId)).size} 种
          </div>
        </div>
      </div>

      {/* 进货列表 */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">原料名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">数量</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">单价</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">总金额</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">供应商</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">备注</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {purchases.slice().reverse().map(purchase => (
              <tr key={purchase.id}>
                <td className="px-6 py-4 text-gray-900">{purchase.purchaseDate}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{purchase.ingredientName}</td>
                <td className="px-6 py-4 text-gray-600">{purchase.quantity} {purchase.unit}</td>
                <td className="px-6 py-4 text-gray-600">¥{purchase.unitPrice}</td>
                <td className="px-6 py-4 font-semibold text-orange-600">¥{purchase.totalAmount}</td>
                <td className="px-6 py-4 text-gray-600">{purchase.supplier || '-'}</td>
                <td className="px-6 py-4 text-gray-600">{purchase.remark || '-'}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(purchase.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {purchases.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                  暂无进货记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 添加进货弹窗 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">添加进货</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">选择原料</label>
                <select
                  required
                  value={formData.ingredientId}
                  onChange={e => {
                    const ing = ingredients.find(i => i.id === e.target.value);
                    setFormData({
                      ...formData,
                      ingredientId: e.target.value,
                      unitPrice: ing?.purchasePrice || 0
                    });
                  }}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="">请选择原料</option>
                  {ingredients.map(ing => (
                    <option key={ing.id} value={ing.id}>
                      {ing.name} (库存: {ing.currentStock}{ing.unit})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">进货数量</label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    required
                    value={formData.quantity}
                    onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    单价 (元/{selectedIngredient?.unit || '单位'})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.unitPrice}
                    onChange={e => setFormData({ ...formData, unitPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">进货日期</label>
                  <input
                    type="date"
                    required
                    value={formData.purchaseDate}
                    onChange={e => setFormData({ ...formData, purchaseDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">供应商</label>
                  <input
                    type="text"
                    value={formData.supplier}
                    onChange={e => setFormData({ ...formData, supplier: e.target.value })}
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
              {selectedIngredient && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-600">
                    进货后库存: <span className="font-semibold">{formData.quantity + selectedIngredient.currentStock}</span> {selectedIngredient.unit}
                  </div>
                  <div className="text-sm text-gray-600">
                    进货金额: <span className="font-semibold text-orange-600">¥{(formData.quantity * formData.unitPrice).toFixed(2)}</span>
                  </div>
                </div>
              )}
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
