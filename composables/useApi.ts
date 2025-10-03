// composables/useApi.ts
import { ref, type Ref } from 'vue'
import type { ApiResponse, ValidationErrors } from '@/types/common'
import type { FetchError } from 'ofetch'
import type { NitroFetchOptions, NitroFetchRequest } from 'nitropack'

/* HTTP method union (chấp nhận cả uppercase & lowercase) */
type HttpMethod =
  | 'GET' | 'HEAD' | 'PATCH' | 'POST' | 'PUT' | 'DELETE' | 'CONNECT' | 'OPTIONS' | 'TRACE'
  | 'get' | 'head' | 'patch' | 'post' | 'put' | 'delete' | 'connect' | 'options' | 'trace'

/* ApiRequestOptions cho phép body typed và params cho GET */
export type ApiRequestOptions<B = unknown> = Omit<NitroFetchOptions<NitroFetchRequest, HttpMethod>, 'body' | 'method'> & {
  method?: HttpMethod | string
  body?: B | FormData | string | null
  params?: Record<string, unknown>
}

type InternalFetchOpts<B> = NitroFetchOptions<NitroFetchRequest, HttpMethod> & {
  params?: Record<string, unknown>
  body?: B | FormData | string | null
}

export function useApi<T>() {
  const data: Ref<T | null> = ref(null)
  const errors: Ref<ValidationErrors | null> = ref(null)
  const message: Ref<string | null> = ref(null)
  const code: Ref<number | null> = ref(null)
  const loading: Ref<boolean> = ref(false)

  /* request generic: B là kiểu của body (inferred khi bạn truyền payload) */
  const request = async <B = unknown>(url: string, options?: ApiRequestOptions<B>) => {
    loading.value = true
    errors.value = null
    message.value = null
    data.value = null
    code.value = null

    try {
      const config = useRuntimeConfig()

      // normalize method => union literal expected bởi Nitro
      const method = options?.method ? (String(options.method).toUpperCase() as HttpMethod) : undefined

      // build fetch options (gộp baseURL + incoming options)
      const fetchOpts = {
        baseURL: config.public.apiBase,
        // spread everything else (we'll adjust params/body below)
        ...(options as object),
        method,
      } as unknown as InternalFetchOpts<B>

      // Prefer explicit params; if GET/HEAD and body given, fallback => params
      if (method === 'GET' || method === 'HEAD') {
        if (options?.params) {
          fetchOpts.params = options.params
        } else if (options?.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
          fetchOpts.params = options.body as Record<string, unknown>
        }
        // remove body for GET/HEAD
        fetchOpts.body = undefined
      } else {
        // non-GET: send body (FormData passes through)
        if (options?.body instanceof FormData) {
          fetchOpts.body = options.body
        } else if (options?.body !== undefined) {
          fetchOpts.body = options.body as B | string | null
          // If you prefer explicit JSON stringification, you can:
          // fetchOpts.body = JSON.stringify(options.body)
          // and set headers: { 'Content-Type': 'application/json' }
        }
      }

      const res = await $fetch<ApiResponse<T>>(url, fetchOpts as NitroFetchOptions<NitroFetchRequest, HttpMethod>)

      code.value = res.code
      if (res.success) {
        data.value = res.data
      } else {
        if (res.code === 422) {
          errors.value = res.data as ValidationErrors
        } else {
          message.value = res.message
        }
      }
    } catch (err: unknown) {
      // ofetch's FetchError has .data, .status
      const e = err as FetchError<ApiResponse<unknown>> | undefined
      if (e?.data && typeof e.data === 'object') {
        // handle structured error from backend (may include code/data/message)
        const body = e.data as { code?: number; message?: string; data?: unknown }
        code.value = body.code ?? null
        if (body.code === 422 && body.data && typeof body.data === 'object') {
          errors.value = body.data as ValidationErrors
        } else {
          message.value = body.message ?? e.message
        }
      } else if (err instanceof Error) {
        message.value = err.message
      } else {
        message.value = 'Unexpected error'
      }
    } finally {
      loading.value = false
    }
  }

  return { data, errors, message, code, loading, request }
}
