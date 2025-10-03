// types/common.d.ts
export interface ApiResponse<T> {
  success: boolean
  code: number
  message: string
  data: T | null
}

export type ValidationErrors = Record<string, string[]>
