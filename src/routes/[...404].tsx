import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { HttpStatusCode } from "@solidjs/start";
import { ArrowLeft } from "lucide-solid";
import { MainLayout } from "@/layouts/main-layout";

export default function NotFoundPage() {
  return (
    <MainLayout>
      <Title>404 - Không tìm thấy trang</Title>
      <HttpStatusCode code={404} />
      <div class="flex flex-col items-center justify-center py-20 text-center">
        <p class="text-sm font-semibold tracking-widest text-sky-400 uppercase">404</p>
        <h1 class="mt-2 text-3xl font-bold text-white">Không tìm thấy trang</h1>
        <p class="mt-2 max-w-md text-sm text-slate-400">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.
        </p>
        <A
          href="/"
          class="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400"
        >
          <ArrowLeft class="h-4 w-4" />
          Quay về trang chủ
        </A>
      </div>
    </MainLayout>
  );
}
