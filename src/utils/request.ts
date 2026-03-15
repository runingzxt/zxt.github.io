/**
 * Fetch 请求工具封装
 * 包含请求拦截、响应拦截、错误处理等功能
 */

// 基础配置
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const TIMEOUT = 10000;

// 请求配置接口
interface RequestConfig {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  data?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number;
}

// 响应数据接口
interface ResponseData<T = any> {
  code: number;
  message: string;
  data: T;
}

// 请求拦截器
const requestInterceptor = (config: RequestConfig): RequestConfig => {
  // 添加认证token
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = {
      ...config.headers,
      'Authorization': `Bearer ${token}`
    };
  }
  
  // 默认Content-Type
  if (!config.headers?.['Content-Type']) {
    config.headers = {
      ...config.headers,
      'Content-Type': 'application/json'
    };
  }
  
  return config;
};

// 响应拦截器
const responseInterceptor = async <T>(response: Response): Promise<ResponseData<T>> => {
  // 处理HTTP错误状态
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`HTTP ${response.status}: ${error || response.statusText}`);
  }
  
  // 解析响应数据
  const data = await response.json();
  
  // 处理业务错误
  if (data.code !== 200) {
    throw new Error(data.message || '请求失败');
  }
  
  return data;
};

// 构建URL（处理query参数）
const buildUrl = (url: string, params?: Record<string, any>): string => {
  if (!params) return url;
  
  const queryString = Object.entries(params)
    .filter(([_, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
  
  return queryString ? `${url}?${queryString}` : url;
};

// 核心请求方法
export const request = async <T = any>(config: RequestConfig): Promise<ResponseData<T>> => {
  // 应用请求拦截器
  const finalConfig = requestInterceptor(config);
  
  // 构建完整URL
  const fullUrl = `${BASE_URL}${buildUrl(finalConfig.url, finalConfig.params)}`;
  
  // 构建请求选项
  const fetchOptions: RequestInit = {
    method: finalConfig.method || 'GET',
    headers: finalConfig.headers,
    credentials: 'include'
  };
  
  // 添加请求体（非GET请求）
  if (finalConfig.data && finalConfig.method !== 'GET') {
    fetchOptions.body = JSON.stringify(finalConfig.data);
  }
  
  // 创建AbortController用于超时控制
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), finalConfig.timeout || TIMEOUT);
  fetchOptions.signal = controller.signal;
  
  try {
    const response = await fetch(fullUrl, fetchOptions);
    clearTimeout(timeoutId);
    return responseInterceptor<T>(response);
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('请求超时，请稍后重试');
      }
      throw error;
    }
    throw new Error('网络请求失败');
  }
};

// 便捷请求方法
export const get = <T = any>(url: string, params?: Record<string, any>, config?: Partial<RequestConfig>) => {
  return request<T>({ url, method: 'GET', params, ...config });
};

export const post = <T = any>(url: string, data?: any, config?: Partial<RequestConfig>) => {
  return request<T>({ url, method: 'POST', data, ...config });
};

export const put = <T = any>(url: string, data?: any, config?: Partial<RequestConfig>) => {
  return request<T>({ url, method: 'PUT', data, ...config });
};

export const del = <T = any>(url: string, params?: Record<string, any>, config?: Partial<RequestConfig>) => {
  return request<T>({ url, method: 'DELETE', params, ...config });
};

export default request;