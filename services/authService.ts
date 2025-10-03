// services/authService.ts
import type { LoginRequest, LoginResponse } from '@/types/auth'
import { useApi } from '@/composables/useApi'

export function useAuthService() {
  // Khởi tạo api với kiểu dữ liệu LoginResponse
  const api = useApi<LoginResponse>()

  // Hàm login gọi thẳng api.request
  const login = async (payload: LoginRequest) => {
    await api.request('/auth/login', {
      method: 'POST',
      body: payload,
    })
  }
  return {
    ...api, // gồm data, errors, message, code, loading
    login,
  }
}
