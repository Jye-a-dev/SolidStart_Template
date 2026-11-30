# SolidStart Production Template

Template khởi tạo dự án **SolidStart v2** (Hybrid SSR / SPA / SSG) chuẩn production với kiến trúc **Thin Routes + Feature-Based Hybrid**, tối ưu cho team 1–10 lập trình viên.

## 1. Tech Stack

| Công nghệ                                         | Phiên bản (`package.json`)                    | Vai trò                                   |
| ------------------------------------------------- | --------------------------------------------- | ----------------------------------------- |
| SolidStart (`@solidjs/start`)                     | `^2.0.0`                                      | Full-stack SSR / SPA / SSG framework      |
| SolidJS (`solid-js`)                              | `^1.9.14`                                     | Fine-grained reactive UI                  |
| Solid Router (`@solidjs/router`)                  | `^1.0.0`                                      | Routing, `query`, `action`, `createAsync` |
| Vite (`vite`) & Nitro (`nitro`)                   | `^8.0.0` / `^3.0.260610-beta`                 | Build tool & server engine                |
| TypeScript (`typescript`)                         | `^6.0.3`                                      | Type-safe strict mode (`@/*` alias)       |
| Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`) | `^4.3.5`                                      | Utility-first CSS v4                      |
| Zod (`zod`)                                       | `^4.6.7`                                      | Schema validation (env, form, API)        |
| Lucide Solid (`lucide-solid`)                     | `^1.84.0`                                     | Icon library                              |
| ESLint / Prettier / Husky / Commitlint            | `^10.16.0` / `^3.10.1` / `^9.1.7` / `^21.3.0` | Linting, formatting & Git hooks           |

## 2. Yêu cầu hệ thống

- **Node.js**: `>= 24` (khuyến nghị dùng đúng phiên bản trong `.nvmrc`: `24`)
- **npm**: `>= 10`
- **Git**: Đã cài đặt để kích hoạt Husky hooks

## 3. Cài đặt & Khởi chạy nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file .env từ mẫu (nếu chưa có)
cp .env.example .env

# 3. Chạy dev server (mặc định http://localhost:5000)
npm run dev
```

## 4. Biến môi trường (`.env`)

| Biến                | Mặc định                    | Mô tả                                             |
| ------------------- | --------------------------- | ------------------------------------------------- |
| `PORT`              | `5000`                      | Cổng chạy Vite dev & preview server               |
| `VITE_APP_URL`      | `http://localhost:5000`     | URL gốc của ứng dụng phía client                  |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL cho các API call trong `src/lib/http.ts` |

## 5. Cấu trúc thư mục & Quy ước team

```text
src/
├── components/ui/        # UI primitives dùng chung (Button, Card, Badge)
├── config/env.ts         # Validate biến môi trường fail-fast bằng Zod
├── features/example/     # Module nghiệp vụ (api, components, schemas, services, types)
├── layouts/              # Layout shell dùng chung (MainLayout)
├── lib/http.ts           # Fetch wrapper type-safe kèm Zod validation
├── routes/               # Thin routes: preload, SEO Title, render feature component
├── types/api.ts          # Kiểu dữ liệu API dùng chung
└── utils/cn.ts           # Helper gộp class Tailwind (clsx + tailwind-merge)
```

- **Thin Routes**: Không viết business logic trong `src/routes/`.
- **Fine-grained Reactivity**: Luôn dùng Signals, `<Show>`, `<For>`, `splitProps`; không dùng cú pháp React.
- **Chất lượng code**: Chạy `type-check`, `lint`, `build` trước khi tạo PR.

## 6. NPM Scripts & Conventional Commits

| Script               | Mô tả                                                     |
| -------------------- | --------------------------------------------------------- |
| `npm run dev`        | Chạy Vite dev server đọc `PORT` từ `.env`                 |
| `npm run build`      | Build ứng dụng SSR/client cho production                  |
| `npm run preview`    | Preview bản build production                              |
| `npm run start`      | Khởi chạy server production từ `.output/server/index.mjs` |
| `npm run type-check` | Kiểm tra kiểu TypeScript (`tsc --noEmit`)                 |
| `npm run lint`       | Kiểm tra lỗi ESLint toàn repo                             |
| `npm run format`     | Format code bằng Prettier + Tailwind plugin               |

Commit message bắt buộc theo chuẩn **Conventional Commits**:
`feat: add user profile`, `fix: resolve ssr hydration mismatch`, `chore: update dependencies`.
