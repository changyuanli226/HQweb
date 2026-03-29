// 烧烤摊管理系统 - API路由
import express, { Request, Response } from 'express';
import { readData, writeData, generateId, getCurrentTime } from './dataStore.js';

const router = express.Router();

// ============ 原料管理 ============

// 获取所有原料
router.get('/ingredients', (req: Request, res: Response) => {
  const ingredients = readData('ingredients.json');
  res.json(ingredients);
});

// 添加原料
router.post('/ingredients', (req: Request, res: Response) => {
  const ingredients = readData('ingredients.json');
  const newIngredient = {
    id: generateId(),
    ...req.body,
    currentStock: Number(req.body.currentStock) || 0,
    minStock: Number(req.body.minStock) || 0,
    purchasePrice: Number(req.body.purchasePrice) || 0,
    salePrice: Number(req.body.salePrice) || 0,
    createTime: getCurrentTime(),
    updateTime: getCurrentTime()
  };
  ingredients.push(newIngredient);
  writeData('ingredients.json', ingredients);
  res.json(newIngredient);
});

// 更新原料
router.put('/ingredients/:id', (req: Request, res: Response) => {
  const ingredients = readData('ingredients.json');
  const index = ingredients.findIndex((i: any) => i.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: '原料不存在' });
  }
  ingredients[index] = {
    ...ingredients[index],
    ...req.body,
    updateTime: getCurrentTime()
  };
  writeData('ingredients.json', ingredients);
  res.json(ingredients[index]);
});

// 删除原料
router.delete('/ingredients/:id', (req: Request, res: Response) => {
  const ingredients = readData('ingredients.json');
  const filtered = ingredients.filter((i: any) => i.id !== req.params.id);
  writeData('ingredients.json', filtered);
  res.json({ success: true });
});

// ============ 进货管理 ============

// 获取进货记录
router.get('/purchases', (req: Request, res: Response) => {
  const purchases = readData('purchases.json');
  const { startDate, endDate } = req.query;
  let filtered = purchases;
  if (startDate && endDate) {
    filtered = purchases.filter((p: any) => 
      p.purchaseDate >= startDate && p.purchaseDate <= endDate
    );
  }
  res.json(filtered);
});

// 添加进货记录
router.post('/purchases', (req: Request, res: Response) => {
  const purchases = readData('purchases.json');
  const ingredients = readData('ingredients.json');
  
  const { ingredientId, quantity, unitPrice, supplier, remark, purchaseDate } = req.body;
  
  // 查找原料
  const ingredient = ingredients.find((i: any) => i.id === ingredientId);
  if (!ingredient) {
    return res.status(404).json({ error: '原料不存在' });
  }
  
  const newPurchase = {
    id: generateId(),
    ingredientId,
    ingredientName: ingredient.name,
    quantity: Number(quantity),
    unit: ingredient.unit,
    unitPrice: Number(unitPrice),
    totalAmount: Number(quantity) * Number(unitPrice),
    supplier,
    remark,
    purchaseDate: purchaseDate || new Date().toISOString().split('T')[0],
    createTime: getCurrentTime()
  };
  
  // 更新库存
  const ingredientIndex = ingredients.findIndex((i: any) => i.id === ingredientId);
  ingredients[ingredientIndex].currentStock += Number(quantity);
  ingredients[ingredientIndex].purchasePrice = Number(unitPrice);
  ingredients[ingredientIndex].updateTime = getCurrentTime();
  
  purchases.push(newPurchase);
  writeData('purchases.json', purchases);
  writeData('ingredients.json', ingredients);
  
  res.json(newPurchase);
});

// 删除进货记录（会扣减库存）
router.delete('/purchases/:id', (req: Request, res: Response) => {
  const purchases = readData('purchases.json');
  const ingredients = readData('ingredients.json');
  
  const purchase = purchases.find((p: any) => p.id === req.params.id);
  if (purchase) {
    // 扣减库存
    const ingredientIndex = ingredients.findIndex((i: any) => i.id === purchase.ingredientId);
    if (ingredientIndex !== -1) {
      ingredients[ingredientIndex].currentStock -= purchase.quantity;
    }
    writeData('ingredients.json', ingredients);
  }
  
  const filtered = purchases.filter((p: any) => p.id !== req.params.id);
  writeData('purchases.json', filtered);
  res.json({ success: true });
});

// ============ 出货/销售管理 ============

// 获取销售记录
router.get('/sales', (req: Request, res: Response) => {
  const sales = readData('sales.json');
  const { startDate, endDate } = req.query;
  let filtered = sales;
  if (startDate && endDate) {
    filtered = sales.filter((s: any) => 
      s.saleDate >= startDate && s.saleDate <= endDate
    );
  }
  res.json(filtered);
});

// 添加销售记录
router.post('/sales', (req: Request, res: Response) => {
  const sales = readData('sales.json');
  const ingredients = readData('ingredients.json');
  
  const { items, totalAmount, actualAmount, discountAmount, paymentMethod, remark, saleDate } = req.body;
  
  // 验证库存并扣减
  for (const item of items) {
    const ingredientIndex = ingredients.findIndex((i: any) => i.id === item.ingredientId);
    if (ingredientIndex === -1) {
      return res.status(404).json({ error: `原料${item.ingredientName}不存在` });
    }
    if (ingredients[ingredientIndex].currentStock < item.quantity) {
      return res.status(400).json({ error: `原料${item.ingredientName}库存不足` });
    }
    ingredients[ingredientIndex].currentStock -= item.quantity;
  }
  
  const newSale = {
    id: generateId(),
    items: items.map((item: any) => ({
      ...item,
      quantity: Number(item.quantity),
      unitPrice: Number(item.unitPrice),
      totalAmount: Number(item.quantity) * Number(item.unitPrice)
    })),
    totalAmount: Number(totalAmount),
    actualAmount: Number(actualAmount) || Number(totalAmount),
    discountAmount: Number(discountAmount) || 0,
    paymentMethod: paymentMethod || '现金',
    remark,
    saleDate: saleDate || new Date().toISOString().split('T')[0],
    createTime: getCurrentTime()
  };
  
  sales.push(newSale);
  writeData('sales.json', sales);
  writeData('ingredients.json', ingredients);
  
  res.json(newSale);
});

// 删除销售记录（恢复库存）
router.delete('/sales/:id', (req: Request, res: Response) => {
  const sales = readData('sales.json');
  const ingredients = readData('ingredients.json');
  
  const sale = sales.find((s: any) => s.id === req.params.id);
  if (sale) {
    // 恢复库存
    for (const item of sale.items) {
      const ingredientIndex = ingredients.findIndex((i: any) => i.id === item.ingredientId);
      if (ingredientIndex !== -1) {
        ingredients[ingredientIndex].currentStock += item.quantity;
      }
    }
    writeData('ingredients.json', ingredients);
  }
  
  const filtered = sales.filter((s: any) => s.id !== req.params.id);
  writeData('sales.json', filtered);
  res.json({ success: true });
});

// ============ 出摊记录 ============

// 获取出摊记录
router.get('/workRecords', (req: Request, res: Response) => {
  const records = readData('workRecords.json');
  const { startDate, endDate } = req.query;
  let filtered = records;
  if (startDate && endDate) {
    filtered = records.filter((r: any) => 
      r.date >= startDate && r.date <= endDate
    );
  }
  res.json(filtered);
});

// 添加出摊记录
router.post('/workRecords', (req: Request, res: Response) => {
  const records = readData('workRecords.json');
  const { date, startTime, endTime, location, weather, remark } = req.body;
  
  // 计算时长
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);
  const duration = (endHour * 60 + endMin - startHour * 60 - startMin) / 60;
  
  const newRecord = {
    id: generateId(),
    date,
    startTime,
    endTime,
    duration: Math.max(0, duration),
    location,
    weather,
    remark,
    createTime: getCurrentTime()
  };
  
  records.push(newRecord);
  writeData('workRecords.json', records);
  res.json(newRecord);
});

// 更新出摊记录
router.put('/workRecords/:id', (req: Request, res: Response) => {
  const records = readData('workRecords.json');
  const index = records.findIndex((r: any) => r.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: '记录不存在' });
  }
  
  const { startTime, endTime } = req.body;
  let duration = records[index].duration;
  
  if (startTime && endTime) {
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    duration = (endHour * 60 + endMin - startHour * 60 - startMin) / 60;
  }
  
  records[index] = {
    ...records[index],
    ...req.body,
    duration: Math.max(0, duration)
  };
  
  writeData('workRecords.json', records);
  res.json(records[index]);
});

// 删除出摊记录
router.delete('/workRecords/:id', (req: Request, res: Response) => {
  const records = readData('workRecords.json');
  const filtered = records.filter((r: any) => r.id !== req.params.id);
  writeData('workRecords.json', filtered);
  res.json({ success: true });
});

// ============ 财务记录 ============

// 获取财务记录
router.get('/finances', (req: Request, res: Response) => {
  const finances = readData('finances.json');
  const { startDate, endDate, type } = req.query;
  let filtered = finances;
  if (startDate && endDate) {
    filtered = filtered.filter((f: any) => 
      f.recordDate >= startDate && f.recordDate <= endDate
    );
  }
  if (type) {
    filtered = filtered.filter((f: any) => f.type === type);
  }
  res.json(filtered);
});

// 添加财务记录
router.post('/finances', (req: Request, res: Response) => {
  const finances = readData('finances.json');
  const newFinance = {
    id: generateId(),
    ...req.body,
    amount: Number(req.body.amount),
    recordDate: req.body.recordDate || new Date().toISOString().split('T')[0],
    createTime: getCurrentTime()
  };
  finances.push(newFinance);
  writeData('finances.json', finances);
  res.json(newFinance);
});

// 删除财务记录
router.delete('/finances/:id', (req: Request, res: Response) => {
  const finances = readData('finances.json');
  const filtered = finances.filter((f: any) => f.id !== req.params.id);
  writeData('finances.json', filtered);
  res.json({ success: true });
});

// ============ 统计分析 ============

// 获取统计数据
router.get('/statistics', (req: Request, res: Response) => {
  const sales = readData('sales.json');
  const purchases = readData('purchases.json');
  const finances = readData('finances.json');
  const ingredients = readData('ingredients.json');
  const workRecords = readData('workRecords.json');
  
  const { startDate, endDate } = req.query;
  
  // 过滤日期范围
  let filteredSales = sales;
  let filteredPurchases = purchases;
  let filteredFinances = finances;
  
  if (startDate && endDate) {
    filteredSales = sales.filter((s: any) => s.saleDate >= startDate && s.saleDate <= endDate);
    filteredPurchases = purchases.filter((p: any) => p.purchaseDate >= startDate && p.purchaseDate <= endDate);
    filteredFinances = finances.filter((f: any) => f.recordDate >= startDate && f.recordDate <= endDate);
  }
  
  // 计算收入
  const totalRevenue = filteredSales.reduce((sum: number, s: any) => sum + s.actualAmount, 0);
  
  // 计算成本（销售商品的原料成本）
  let totalCost = 0;
  const ingredientCostMap: Record<string, number> = {};
  
  // 建立原料采购价格映射（使用最新的采购价）
  filteredPurchases.forEach((p: any) => {
    ingredientCostMap[p.ingredientId] = p.unitPrice;
  });
  
  filteredSales.forEach((sale: any) => {
    sale.items.forEach((item: any) => {
      const cost = ingredientCostMap[item.ingredientId] || 0;
      totalCost += cost * item.quantity;
    });
  });
  
  // 其他支出
  const otherExpenses = filteredFinances
    .filter((f: any) => f.type === '支出')
    .reduce((sum: number, f: any) => sum + f.amount, 0);
  
  totalCost += otherExpenses;
  
  // 其他收入
  const otherIncome = filteredFinances
    .filter((f: any) => f.type === '收入')
    .reduce((sum: number, f: any) => sum + f.amount, 0);
  
  const finalRevenue = totalRevenue + otherIncome;
  const totalProfit = finalRevenue - totalCost;
  const profitRate = finalRevenue > 0 ? (totalProfit / finalRevenue) * 100 : 0;
  
  // 每日销售统计
  const dailyMap: Record<string, { revenue: number; cost: number; orderCount: number }> = {};
  filteredSales.forEach((sale: any) => {
    const date = sale.saleDate;
    if (!dailyMap[date]) {
      dailyMap[date] = { revenue: 0, cost: 0, orderCount: 0 };
    }
    dailyMap[date].revenue += sale.actualAmount;
    dailyMap[date].orderCount += 1;
    
    sale.items.forEach((item: any) => {
      const cost = ingredientCostMap[item.ingredientId] || 0;
      dailyMap[date].cost += cost * item.quantity;
    });
  });
  
  const dailySales = Object.entries(dailyMap).map(([date, data]) => ({
    date,
    revenue: data.revenue,
    cost: data.cost,
    profit: data.revenue - data.cost,
    orderCount: data.orderCount
  })).sort((a, b) => a.date.localeCompare(b.date));
  
  // 畅销原料
  const ingredientSalesMap: Record<string, { name: string; saleCount: number; saleAmount: number }> = {};
  filteredSales.forEach((sale: any) => {
    sale.items.forEach((item: any) => {
      if (!ingredientSalesMap[item.ingredientId]) {
        ingredientSalesMap[item.ingredientId] = { name: item.ingredientName, saleCount: 0, saleAmount: 0 };
      }
      ingredientSalesMap[item.ingredientId].saleCount += item.quantity;
      ingredientSalesMap[item.ingredientId].saleAmount += item.totalAmount;
    });
  });
  
  const topIngredients = Object.entries(ingredientSalesMap)
    .map(([id, data]) => ({
      ingredientId: id,
      ...data
    }))
    .sort((a, b) => b.saleAmount - a.saleAmount)
    .slice(0, 10);
  
  // 月度对比
  const monthlyMap: Record<string, { revenue: number; profit: number }> = {};
  [...filteredSales, ...filteredFinances.filter((f: any) => f.type === '收入')].forEach((item: any) => {
    const month = item.saleDate?.substring(0, 7) || item.recordDate?.substring(0, 7);
    if (month) {
      if (!monthlyMap[month]) {
        monthlyMap[month] = { revenue: 0, profit: 0 };
      }
      monthlyMap[month].revenue += item.actualAmount || item.amount || 0;
    }
  });
  
  const monthlyComparison = Object.entries(monthlyMap)
    .map(([month, data]) => ({
      month,
      revenue: data.revenue,
      profit: data.revenue * (profitRate / 100) // 估算利润
    }))
    .sort((a, b) => a.month.localeCompare(b.month));
  
  // 出摊统计
  const totalWorkDays = workRecords.length;
  const totalWorkHours = workRecords.reduce((sum: number, r: any) => sum + r.duration, 0);
  const avgWorkHours = totalWorkDays > 0 ? totalWorkHours / totalWorkDays : 0;
  
  res.json({
    totalRevenue: finalRevenue,
    totalCost,
    totalProfit,
    profitRate: Math.round(profitRate * 100) / 100,
    dailySales,
    topIngredients,
    monthlyComparison,
    workStats: {
      totalWorkDays,
      totalWorkHours: Math.round(totalWorkHours * 10) / 10,
      avgWorkHours: Math.round(avgWorkHours * 10) / 10
    }
  });
});

// 库存预警
router.get('/stockAlert', (req: Request, res: Response) => {
  const ingredients = readData('ingredients.json');
  const alertItems = ingredients.filter((i: any) => i.currentStock <= i.minStock);
  res.json(alertItems);
});

export default router;
