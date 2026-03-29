// 烧烤管理系统 - API客户端
const API_BASE = 'http://localhost:3100/api/bbq';

async function fetchAPI(endpoint: string, options?: RequestInit) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || '请求失败');
  }
  return response.json();
}

// 原料管理
export const ingredientAPI = {
  getAll: () => fetchAPI('/ingredients'),
  create: (data: any) => fetchAPI('/ingredients', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/ingredients/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/ingredients/${id}`, { method: 'DELETE' }),
};

// 进货管理
export const purchaseAPI = {
  getAll: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return fetchAPI(`/purchases?${params}`);
  },
  create: (data: any) => fetchAPI('/purchases', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/purchases/${id}`, { method: 'DELETE' }),
};

// 销售管理
export const saleAPI = {
  getAll: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return fetchAPI(`/sales?${params}`);
  },
  create: (data: any) => fetchAPI('/sales', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/sales/${id}`, { method: 'DELETE' }),
};

// 出摊记录
export const workRecordAPI = {
  getAll: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return fetchAPI(`/workRecords?${params}`);
  },
  create: (data: any) => fetchAPI('/workRecords', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchAPI(`/workRecords/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/workRecords/${id}`, { method: 'DELETE' }),
};

// 财务管理
export const financeAPI = {
  getAll: (startDate?: string, endDate?: string, type?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    if (type) params.append('type', type);
    return fetchAPI(`/finances?${params}`);
  },
  create: (data: any) => fetchAPI('/finances', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id: string) => fetchAPI(`/finances/${id}`, { method: 'DELETE' }),
};

// 统计分析
export const statisticsAPI = {
  get: (startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return fetchAPI(`/statistics?${params}`);
  },
};

// 库存预警
export const stockAlertAPI = {
  get: () => fetchAPI('/stockAlert'),
};
