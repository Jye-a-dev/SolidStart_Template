# Quy tắc phát triển SolidStart (AGENTS.md)

## 1. SolidStart v2 & Fine-Grained Reactivity

- Sử dụng SolidStart v2 (`vite.config.ts` với `solidStart()` + `nitro()`), tuyệt đối không dùng `app.config.ts` của v1.
- Dùng reactivity chuẩn SolidJS: `createSignal`, `createMemo`, `createEffect`, `<Show>`, `<For>`, `<Switch>/<Match>`.
- Tuyệt đối CẤM cú pháp React (`useState`, `useEffect`, `className`, `.map()` thay cho `<For>`) hoặc thao tác DOM thủ công.
- Không destructure `props` trực tiếp; luôn dùng `splitProps` hoặc truy cập `props.xxx` để giữ nguyên reactivity.
- Sử dụng `@solidjs/router` (`query`, `action`, `createAsync`, `useSubmission`, `<A>`) và server functions (`"use server"`).
- Dùng icon từ `lucide-solid`, merge class Tailwind bằng `cn()` từ `@/utils/cn`.

## 2. Kiến trúc Thin Routes + Feature-Based Hybrid

- `src/routes/` chỉ giữ mỏng: khai báo `route.preload`, SEO `<Title>`, bọc layout và render root component từ `src/features/*`.
- Nghiệp vụ đặt trong `src/features/<feature>/` gồm: `api/`, `components/`, `schemas/`, `services/`, `types/`.
- UI dùng chung đặt tại `src/components/ui/`, layout tại `src/layouts/`, HTTP client tại `src/lib/`.
- Luôn dùng alias `@/*` trỏ tới `./src/*`.

## 3. TypeScript, Styling & Validation

- TypeScript `strict: true`, không dùng `any`, không để unused vars/imports.
- Tailwind CSS v4 (`@import "tailwindcss";` trong `src/app.css`), không tạo `tailwind.config.js`.
- Mọi dữ liệu đầu vào (form, API response, `src/config/env.ts`) phải validate qua `zod` (v4).

## 4. Port & Môi trường

- Mặc định chạy ở port `5000` qua `.env` (`PORT=5000`), đọc bằng `loadEnv` trong `vite.config.ts`.
- Không hardcode `--port` trong `package.json` hay URL/secret trong source code.

## 5. Chất lượng & Git Workflow

- Trước khi commit phải pass 100%: `npm run type-check`, `npm run lint`, `npm run build`.
- Tuân thủ Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`) qua Husky + Commitlint.
- Không tạo thêm file `.md`, `.log`, `.txt` thừa ngoài danh sách chuẩn của repo.
