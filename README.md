Stuctured Nuxt 3 Project

project-root/
├─ composables/            # Chứa logic tái sử dụng (gọi API, hooks)
│   ├─ useApi.ts           # Hàm gọi API chung (fetch wrapper)
│   └─ useAuth.ts          # Ví dụ: login, logout
│
├─ services/               # Layer service: định nghĩa API cụ thể
│   └─ authService.ts      # API login, register...
│   └─ projectService.ts   # API liên quan project
│
├─ types/                  # Định nghĩa request/response
│   └─ auth.d.ts           # LoginRequest, LoginResponse
│   └─ project.d.ts
│
├─ pages/                  # Nuxt pages
│   └─ login.vue
│
nuxt.config.ts
