import { useAuthService } from '@/services/authService'
import type { LoginRequest } from '@/types/auth'
import { STORAGE_KEYS } from '@/common/constants'

export const useAuth = () => {
  const { data, errors, message, loading, login: loginApi } = useAuthService()
  // state user/token global
  const user = useState('user', () => null as null | { id: number; name: string; email: string })
  const token = useState<string | null>('token', () => null)

  const login = async (payload: LoginRequest) => {
    await loginApi(payload)

    if (data.value) {
      token.value = data.value.token
      user.value = data.value.user

      // lưu vào cookie
      const cookie = useCookie(STORAGE_KEYS.TOKEN)
      cookie.value = data.value.token
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    useCookie(STORAGE_KEYS.TOKEN).value = null
  }

  return { user, token, login, logout, data, errors, message, loading }
}
