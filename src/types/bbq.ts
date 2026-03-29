// 烧烤摊管理系统 - 数据类型定义

// 原料类型
export interface Ingredient {
  id: string;
  name: string;
  category: '肉类' | '蔬菜' | '调料' | '饮料' | '其他';
  unit: string; // 斤、个、瓶、袋等
  currentStock: number; // 当前库存
  minStock: number; // 最低库存提醒
  purchasePrice: number; // 采购价
  salePrice: number; // 销售价
  supplier?: string; // 供应商
  createTime: string;
  updateTime: string;
}

// 进货记录
export interface Purchase {
  id: string;
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalAmount: number;
  supplier?: string;
  remark?: string;
  purchaseDate: string;
  createTime: string;
}

// 出货/销售记录
export interface Sale {
  id: string;
  items: SaleItem[];
  totalAmount: number;
  actualAmount: number; // 实收金额
  discountAmount: number; // 优惠金额
  paymentMethod: '现金' | '微信' | '支付宝' | '其他';
  remark?: string;
  saleDate: string;
  createTime: string;
}

// 销售明细
export interface SaleItem {
  ingredientId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalAmount: number;
}

// 出摊记录
export interface WorkRecord {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // 时长（小时）
  location?: string;
  weather?: string;
  remark?: string;
  createTime: string;
}

// 财务记录
export interface Finance {
  id: string;
  type: '收入' | '支出';
  category: string;
  amount: number;
  remark?: string;
  recordDate: string;
  createTime: string;
}

// 统计数据
export interface Statistics {
  totalRevenue: number; // 总收入
  totalCost: number; // 总成本
  totalProfit: number; // 总利润
  profitRate: number; // 利润率
  dailySales: DailySale[];
  topIngredients: TopIngredient[];
  monthlyComparison: MonthlyData[];
}

// 每日销售
export interface DailySale {
  date: string;
  revenue: number;
  cost: number;
  profit: number;
  orderCount: number;
}

// 畅销原料
export interface TopIngredient {
  ingredientId: string;
  ingredientName: string;
  saleCount: number;
  saleAmount: number;
}

// 月度对比
export interface MonthlyData {
  month: string;
  revenue: number;
  profit: number;
}
