// 数据存储管理 - 使用JSON文件存储
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '../data');

// 确保数据目录存在
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 初始化数据文件
const initDataFile = (filename: string, defaultData: any) => {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
  return filePath;
};

// 初始化所有数据文件
initDataFile('ingredients.json', []);
initDataFile('purchases.json', []);
initDataFile('sales.json', []);
initDataFile('workRecords.json', []);
initDataFile('finances.json', []);

// 读取数据
export const readData = (filename: string): any[] => {
  const filePath = path.join(dataDir, filename);
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// 写入数据
export const writeData = (filename: string, data: any[]): void => {
  const filePath = path.join(dataDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

// 生成ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// 获取当前时间
export const getCurrentTime = (): string => {
  return new Date().toISOString();
};
