# Cấu trúc thư mục dự án Next.js - Template

```
project-name/
├── public/                             # Static assets (images, fonts, icons, etc.)
│   ├── images/
│   ├── fonts/
│   └── favicon.ico
│
├── src/
│   ├── @types/                         # TypeScript type definitions
│   │   └── *.d.ts
│   │
│   ├── app/                            # Next.js App Router
│   │   ├── (auth)/                     # Route group - Authentication pages
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (dashboard)/                # Route group - Protected pages
│   │   │   ├── layout.tsx              # Layout cho protected routes
│   │   │   ├── page.tsx                # Home/Dashboard page
│   │   │   ├── feature-1/
│   │   │   │   └── page.tsx
│   │   │   └── feature-2/
│   │   │       └── page.tsx
│   │   │
│   │   ├── layout.tsx                   # Root layout
│   │   ├── globals.css                  # Global styles
│   │   ├── loading.tsx                  # Loading component
│   │   └── error.tsx                    # Error boundary
│   │
│   ├── components/                     # React components
│   │   ├── feature-1/                   # Feature-specific components
│   │   │   ├── index.tsx
│   │   │   └── sub-component.tsx
│   │   │
│   │   ├── feature-2/
│   │   │   └── index.tsx
│   │   │
│   │   └── shared/                     # Shared/reusable components
│   │       ├── common/                  # Common UI components
│   │       │   ├── button.tsx
│   │       │   ├── input.tsx
│   │       │   ├── modal.tsx
│   │       │   ├── card.tsx
│   │       │   └── ...
│   │       │
│   │       ├── form/                    # Form components
│   │       │   ├── input.tsx
│   │       │   ├── select.tsx
│   │       │   ├── checkbox.tsx
│   │       │   └── ...
│   │       │
│   │       └── layout/                  # Layout components
│   │           ├── header.tsx
│   │           ├── sidebar.tsx
│   │           ├── footer.tsx
│   │           └── ...
│   │
│   ├── api/                            # API client modules
│   │   ├── auth/
│   │   │   └── index.ts
│   │   ├── feature-1/
│   │   │   └── index.ts
│   │   ├── feature-2/
│   │   │   └── index.ts
│   │   └── index.ts                    # Base API config
│   │
│   ├── lib/                            # Library utilities
│   │   ├── clients/                    # Client libraries
│   │   │   ├── http-client.ts          # HTTP client (axios, fetch, etc.)
│   │   │   ├── hooks/                  # Custom hooks
│   │   │   │   ├── use-auth.ts
│   │   │   │   ├── use-api.ts
│   │   │   │   └── ...
│   │   │   ├── context/                 # React contexts
│   │   │   │   ├── auth-context.tsx
│   │   │   │   └── ...
│   │   │   └── store/                   # State management (Redux, Zustand, etc.)
│   │   │       ├── store.ts
│   │   │       ├── slices/
│   │   │       └── hooks.ts
│   │   │
│   │   ├── utils/                      # Utility functions
│   │   │   ├── format.ts
│   │   │   ├── validation.ts
│   │   │   └── ...
│   │   │
│   │   └── validators/                 # Validation utilities
│   │       └── *.ts
│   │
│   ├── hooks/                          # Global custom hooks (optional)
│   │   ├── use-debounce.ts
│   │   ├── use-local-storage.ts
│   │   └── ...
│   │
│   ├── configs/                        # Configuration files
│   │   ├── theme.ts
│   │   ├── constants.ts
│   │   └── ...
│   │
│   ├── constants/                      # Constants
│   │   ├── routes.ts
│   │   ├── api-endpoints.ts
│   │   └── ...
│   │
│   ├── i18n/                           # Internationalization (optional)
│   │   ├── locales/
│   │   │   ├── en/
│   │   │   │   ├── common.json
│   │   │   │   └── ...
│   │   │   └── vi/
│   │   │       ├── common.json
│   │   │       └── ...
│   │   └── config.ts
│   │
│   ├── models/                         # TypeScript models/interfaces
│   │   ├── user.ts
│   │   ├── api-response.ts
│   │   └── ...
│   │
│   └── styles/                         # Additional styles (optional)
│       ├── variables.css
│       └── ...
│
├── .env.local                          # Environment variables (local)
├── .env.example                        # Environment variables template
├── .gitignore
├── .eslintrc.json                      # ESLint configuration
├── .prettierrc                         # Prettier configuration
├── next.config.ts                      # Next.js configuration
├── package.json
├── tsconfig.json                       # TypeScript configuration
├── tailwind.config.ts                  # Tailwind CSS configuration (if using)
├── postcss.config.js                   # PostCSS configuration
└── README.md
```

## Mô tả các thư mục chính

### `/src/app`
Thư mục chứa các routes của Next.js App Router (Next.js 13+):
- `(auth)/`: Route group cho các trang authentication (login, register, ...)
- `(dashboard)/`: Route group cho các trang protected (sau khi đăng nhập)
- `layout.tsx`: Root layout cho toàn bộ ứng dụng
- `globals.css`: Global styles
- `loading.tsx`: Loading UI component
- `error.tsx`: Error boundary component

### `/src/components`
Thư mục chứa tất cả React components:
- Mỗi feature có thư mục riêng chứa components của feature đó
- `shared/`: Chứa các components dùng chung:
  - `common/`: UI components cơ bản (button, input, modal, card, ...)
  - `form/`: Form components (input, select, checkbox, ...)
  - `layout/`: Layout components (header, sidebar, footer, ...)

### `/src/api`
Thư mục chứa các API client modules:
- Mỗi feature có một module riêng để gọi API
- `index.ts`: Base API configuration (axios instance, interceptors, ...)

### `/src/lib`
Thư mục chứa các utilities và libraries:
- `clients/`: HTTP client, state management, custom hooks, contexts
- `utils/`: Utility functions (format, validation, ...)
- `validators/`: Validation utilities

### `/src/hooks` (Optional)
Thư mục chứa các custom hooks dùng chung (có thể đặt trong `lib/clients/hooks` thay vì tách riêng).

### `/src/configs`
Thư mục chứa các file cấu hình (theme, constants, ...).

### `/src/constants`
Thư mục chứa các constants được sử dụng trong ứng dụng (routes, API endpoints, ...).

### `/src/i18n` (Optional)
Thư mục chứa các file internationalization nếu dự án hỗ trợ đa ngôn ngữ.

### `/src/models`
Thư mục chứa các TypeScript models/interfaces cho data structures.

### `/public`
Thư mục chứa các static assets (images, fonts, icons, ...).

## Quy tắc đặt tên

- **Components**: PascalCase (ví dụ: `UserCard.tsx`)
- **Hooks**: camelCase với prefix `use` (ví dụ: `useAuth.ts`)
- **Utils/Helpers**: camelCase (ví dụ: `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (ví dụ: `API_ENDPOINTS.ts`)
- **Types/Interfaces**: PascalCase (ví dụ: `User.ts`, `ApiResponse.ts`)

## Best Practices

1. **Tổ chức theo feature**: Mỗi feature nên có thư mục riêng trong `components/`, `app/`, và `api/`
2. **Shared components**: Đặt các components dùng chung trong `components/shared/`
3. **API organization**: Mỗi feature có module API riêng trong `api/`
4. **Type safety**: Sử dụng TypeScript cho tất cả files
5. **Code splitting**: Tách logic phức tạp thành custom hooks hoặc utilities
6. **Environment variables**: Sử dụng `.env.local` cho local development và `.env.example` cho template
