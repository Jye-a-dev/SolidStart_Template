import { createAsync, useAction, useSubmission } from "@solidjs/router";
import { CheckCircle2, Circle, Plus, Server, Zap } from "lucide-solid";
import { createMemo, createSignal, For, Show } from "solid-js";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  createExampleAction,
  getExamplesQuery,
  toggleExampleAction,
} from "@/features/example/services/example.service";
import type { ExampleItem } from "@/features/example/types/example.types";

const categoryLabel: Record<ExampleItem["category"], string> = {
  ssr: "SSR & Routing",
  reactivity: "Signals",
  validation: "Zod v4",
};

export function ExampleDashboard() {
  const examples = createAsync(() => getExamplesQuery());
  const submission = useSubmission(createExampleAction);
  const toggleExample = useAction(toggleExampleAction);

  const [filter, setFilter] = createSignal<"all" | "pending" | "completed">("all");
  const [titleInput, setTitleInput] = createSignal("");

  const filteredExamples = createMemo(() => {
    const items = examples() ?? [];
    const currentFilter = filter();

    if (currentFilter === "pending") {
      return items.filter((item) => !item.completed);
    }
    if (currentFilter === "completed") {
      return items.filter((item) => item.completed);
    }
    return items;
  });

  const completedCount = createMemo(
    () => (examples() ?? []).filter((item) => item.completed).length,
  );

  return (
    <div class="space-y-8">
      <section class="space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="info">
            <Server class="h-3 w-3" />
            Hybrid SSR / SPA / SSG
          </Badge>
          <Badge variant="success">
            <Zap class="h-3 w-3" />
            Fine-grained Reactivity
          </Badge>
        </div>
        <h1 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          SolidStart Production Template
        </h1>
        <p class="max-w-2xl text-sm text-slate-400 sm:text-base">
          Kiến trúc Thin Routes + Feature-Based Hybrid với SolidStart v2, Tailwind CSS v4, Zod v4 và
          server functions (<code class="text-sky-300">&quot;use server&quot;</code>).
        </p>
      </section>

      <Card class="space-y-5">
        <form
          action={createExampleAction}
          method="post"
          onSubmit={() => {
            setTimeout(() => setTitleInput(""), 0);
          }}
          class="flex flex-col gap-3 sm:flex-row"
        >
          <input
            name="title"
            type="text"
            value={titleInput()}
            onInput={(e) => setTitleInput(e.currentTarget.value)}
            placeholder="Thêm task mới (ví dụ: Tích hợp Auth middleware)..."
            class="h-10 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
          />
          <select
            name="category"
            aria-label="Danh mục"
            class="h-10 rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-slate-200 focus:border-sky-500 focus:outline-none"
          >
            <option value="ssr">SSR &amp; Routing</option>
            <option value="reactivity">Signals</option>
            <option value="validation">Zod v4</option>
          </select>
          <Button type="submit" disabled={submission.pending}>
            <Plus class="h-4 w-4" />
            {submission.pending ? "Đang lưu..." : "Thêm mới"}
          </Button>
        </form>

        <Show when={submission.result?.error}>
          {(errorMessage) => (
            <p class="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {errorMessage()}
            </p>
          )}
        </Show>

        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div class="flex items-center gap-1.5">
            <Button
              size="sm"
              variant={filter() === "all" ? "primary" : "ghost"}
              onClick={() => setFilter("all")}
            >
              Tất cả ({(examples() ?? []).length})
            </Button>
            <Button
              size="sm"
              variant={filter() === "pending" ? "primary" : "ghost"}
              onClick={() => setFilter("pending")}
            >
              Đang làm
            </Button>
            <Button
              size="sm"
              variant={filter() === "completed" ? "primary" : "ghost"}
              onClick={() => setFilter("completed")}
            >
              Hoàn thành ({completedCount()})
            </Button>
          </div>
        </div>

        <ul class="divide-y divide-slate-800/80">
          <For
            each={filteredExamples()}
            fallback={
              <li class="py-8 text-center text-sm text-slate-500">
                Không có mục nào phù hợp bộ lọc hiện tại.
              </li>
            }
          >
            {(item) => (
              <li class="flex items-center justify-between gap-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleExample(item.id)}
                  class="flex flex-1 cursor-pointer items-center gap-3 text-left"
                >
                  <Show
                    when={item.completed}
                    fallback={<Circle class="h-5 w-5 shrink-0 text-slate-500" />}
                  >
                    <CheckCircle2 class="h-5 w-5 shrink-0 text-emerald-400" />
                  </Show>
                  <span
                    class={
                      item.completed
                        ? "text-sm text-slate-500 line-through"
                        : "text-sm font-medium text-slate-100"
                    }
                  >
                    {item.title}
                  </span>
                </button>
                <Badge>{categoryLabel[item.category]}</Badge>
              </li>
            )}
          </For>
        </ul>
      </Card>
    </div>
  );
}
