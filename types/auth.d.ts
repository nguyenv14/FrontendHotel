// types/auth.d.ts
export interface LoginRequest {
  email: string
  password: string
}

export interface UserLoginResponse {
  id: number
  name: string
  email: string
  phone: string
}

export interface LoginResponse {
  token: string
  user: UserLoginResponse
}
