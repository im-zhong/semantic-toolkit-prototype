import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 格式化百分比
export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

// 格式化数字
export function formatNumber(value: number): string {
  if (value >= 10000) {
    return `${(value / 10000).toFixed(1)}万`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}k`;
  }
  return value.toString();
}

// 格式化置信度
export function formatConfidence(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

// 获取置信度等级
export function getConfidenceLevel(value: number): 'high' | 'medium' | 'low' {
  if (value >= 0.8) return 'high';
  if (value >= 0.6) return 'medium';
  return 'low';
}

// 获取置信度颜色
export function getConfidenceColor(value: number): string {
  if (value >= 0.8) return '#22c55e'; // green-500
  if (value >= 0.6) return '#f59e0b'; // amber-500
  return '#ef4444'; // red-500
}

// 模拟异步处理
export async function simulateProcessing(ms: number = 1500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 生成唯一ID
export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
