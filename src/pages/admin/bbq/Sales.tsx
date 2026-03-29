import { useState, useEffect } from 'react';
import { saleAPI, ingredientAPI } from '../../../api/bbq';
import { Sale, Ingredient, SaleItem } from '../../../types/bbq';
import { Plus, Trash2 } from 'lucide-react';

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [items, setItems] = useState<SaleItem[]>([]);
  const [formData, setFormData] = useState({
    paymentMethod: '现金' as const,
    discountAmount: 0,
    remark: '',
    saleDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [salesData, ingredientsData] = await Promise.all([
        saleAPI.getAll(),
        ingredientAPI.getAll()
      ]);
      setSales(salesData);
      setIngredients(ingredientsData);
    } catch (error) {
      console.error('加载失败:', error);
    }
  };

  const handleAddItem = (ingredientId: string) => {
    const ing = ingredients.find(i => i.id === ingredientId);
    if (!ing) return;
    
    const existing = items.find(i => i.ingredientId === ingredientId);
    if (existing) {
      setItems(items.map(i => 
        i.ingredientId === ingredientId 
          ? { ...i, quantity: i.quantity + 1, totalAmount: (i.quantity + 1) * i.unitPrice }
          : i
      ));
    } else {
      setItems([...items, {
        ingredientId: ing.id,
        ingredientName: ing.name,
        quantity: 1,
        unit: ing.unit,
        unitPrice: ing.salePrice,
        totalAmount: ing.salePrice
      }]);
    }
  };

  const updateItemQuantity = (ingredientId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems(items.filter(i => i.ingredientId !== ingredientId));
    } else {
      setItems(items.map(i => 
        i.ingredientId === ingredientId 
          ? { ...i, quantity, totalAmount: quantity * i.unitPrice }
          : i
      ));
    }
  };

  const removeItem = (ingredientId: string) => {
    setItems(items.filter(i => i.ingredientId !== ingredientId));
  };

  const totalAmount = items.reduce((sum, item) => sum + item.totalAmount, 0);
  const actualAmount = totalAmount - formData.discountAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('请添加销售商品');
      return;
    }
    try {
      await saleAPI.create({
        ...formData,
        items,
        totalAmount,
        actualAmount
      });
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error: any) {
      alert(error.message || '操作失败');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('确定删除该销售记录吗？库存将被恢复。')) {
      try {
        await saleAPI.delete(id);
        loadData();
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const resetForm = () => {
    setItems([]);
    setFormData({
      paymentMethod: '现金',
      discountAmount: 0,
      remark: '',
      saleDate: new Date().toISOString().split('T')[0]
    });
  };

  // 统计
  const totalRevenue = sales.reduce((sum, s) => sum + s.actualAmount, 0);
  const todaySales = sales.filter(s => s.saleDate === new Date().toISOString().split('T')[0]);
  const todayRevenue = todaySales.reduce((sum, s) => sum + s.actualAmount, 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">销售管理</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
        >
          <Plus size={20} /> 添加销售
        </button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">今日销售</div>
          <div className="text-2xl font-bold text-green-600">¥{todayRevenue.toFixed(2)}</div>
          <div className="text-sm text-gray-500">{todaySales.length} 单</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">总收入</div>
          <div className="text-2xl font-bold text-orange-600">¥{totalRevenue.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">总订单数</div>
          <div className="text-2xl font-bold text-gray-800">{sales.length} 单</div>
        </div>
      </div>

      {/* 销售列表 */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">商品明细</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">订单金额</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">实收金额</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">支付方式</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">备注</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sales.slice().reverse().map(sale => (
              <tr key={sale.id}>
                <td className="px-6 py-4 text-gray-900">{sale.saleDate}</td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    {sale.items.map(item => (
                      <div key={item.ingredientId}>
                        {item.ingredientName} x {item.quantity}{item.unit}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {sale.totalAmount > sale.actualAmount && (
                    <span className="line-through">¥{sale.totalAmount}</span>
                  )}
                </td>
                <td className="px-6 py-4 font-semibold text-green-600">¥{sale.actualAmount}</td>
                <td className="px-6 py-4 text-gray-600">{sale.paymentMethod}</td>
                <td className="px-6 py-4 text-gray-600">{sale.remark || '-'}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(sale.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {sales.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  暂无销售记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 添加销售弹窗 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">添加销售</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 添加商品 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">添加商品</label>
                <select
                  value=""
                  onChange={e => {
                    if (e.target.value) handleAddItem(e.target.value);
                  }}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="">选择原料添加到销售</option>
                  {ingredients.map(ing => (
                    <option key={ing.id} value={ing.id} disabled={ing.currentStock <= 0}>
                      {ing.name} - ¥{ing.salePrice}/{ing.unit} (库存: {ing.currentStock})
                    </option>
                  ))}
                </select>
              </div>

              {/* 已选商品 */}
              {items.length > 0 && (
                <div className="border rounded-lg divide-y">
                  {items.map(item => (
                    <div key={item.ingredientId} className="p-3 flex items-center justify-between">
                      <div>
                        <div className="font-medium">{item.ingredientName}</div>
                        <div className="text-sm text-gray-500">
                          ¥{item.unitPrice}/{item.unit}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateItemQuantity(item.ingredientId, item.quantity - 1)}
                          className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200"
                        >
                          -
                        </button>
                        <span className="w-12 text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateItemQuantity(item.ingredientId, item.quantity + 1)}
                          className="w-8 h-8 rounded bg-gray-100 hover:bg-gray-200"
                        >
                          +
                        </button>
                        <span className="w-20 text-right font-semibold">¥{item.totalAmount}</span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.ingredientId)}
                          className="p-1 text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">销售日期</label>
                  <input
                    type="date"
                    required
                    value={formData.saleDate}
                    onChange={e => setFormData({ ...formData, saleDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">支付方式</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={e => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="现金">现金</option>
                    <option value="微信">微信</option>
                    <option value="支付宝">支付宝</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">优惠金额</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.discountAmount}
                    onChange={e => setFormData({ ...formData, discountAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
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
              </div>

              {/* 金额汇总 */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>订单金额:</span>
                  <span>¥{totalAmount.toFixed(2)}</span>
                </div>
                {formData.discountAmount > 0 && (
                  <div className="flex justify-between text-red-500">
                    <span>优惠:</span>
                    <span>-¥{formData.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold text-green-600">
                  <span>实收金额:</span>
                  <span>¥{actualAmount.toFixed(2)}</span>
                </div>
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
                  disabled={items.length === 0}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50"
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
