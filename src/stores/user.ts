import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { post } from '../utils/request';

// 用户信息接口
interface UserInfo {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
}

// 登录参数接口
interface LoginParams {
  username: string;
  password: string;
}

// 登录响应接口
interface LoginResponse {
  token: string;
  userInfo: UserInfo;
}

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref<string>(localStorage.getItem('token') || '');
  const userInfo = ref<UserInfo | null>(null);
  const loading = ref(false);

  // Getters
  const isLoggedIn = computed(() => !!token.value);
  const username = computed(() => userInfo.value?.username || '');

  // Actions
  const login = async (params: LoginParams) => {
    loading.value = true;
    try {
      // 这里调用登录API
      // const response = await post<LoginResponse>('/api/auth/login', params);
      
      // 模拟登录成功（实际项目中使用上面那行代码）
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockResponse = {
        code: 200,
        message: '登录成功',
        data: {
          token: 'mock_token_' + Date.now(),
          userInfo: {
            id: 1,
            username: params.username,
            nickname: '管理员',
            avatar: ''
          }
        }
      };
      
      if (mockResponse.code === 200) {
        token.value = mockResponse.data.token;
        userInfo.value = mockResponse.data.userInfo;
        localStorage.setItem('token', mockResponse.data.token);
        localStorage.setItem('userInfo', JSON.stringify(mockResponse.data.userInfo));
        return true;
      }
      return false;
    } catch (error) {
      console.error('登录失败:', error);
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    token.value = '';
    userInfo.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
  };

  const initUserInfo = () => {
    const storedUserInfo = localStorage.getItem('userInfo');
    if (storedUserInfo) {
      try {
        userInfo.value = JSON.parse(storedUserInfo);
      } catch {
        userInfo.value = null;
      }
    }
  };

  return {
    token,
    userInfo,
    loading,
    isLoggedIn,
    username,
    login,
    logout,
    initUserInfo
  };
});