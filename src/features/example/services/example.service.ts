import { action, query } from "@solidjs/router";
import { createExampleSchema } from "@/features/example/schemas/example.schema";
import type { ExampleItem } from "@/features/example/types/example.types";

const exampleStore: ExampleItem[] = [
  {
    id: "ex-1",
    title: "Thin Routes + Feature-Based Hybrid Architecture",
    category: "ssr",
    completed: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "ex-2",
    title: "Fine-grained Signals & Control Flow (<Show>, <For>)",
    category: "reactivity",
    completed: true,
    createdAt: "2026-01-01T00:05:00.000Z",
  },
  {
    id: "ex-3",
    title: "Fail-fast Env & Form Validation with Zod v4",
    category: "validation",
    completed: false,
    createdAt: "2026-01-01T00:10:00.000Z",
  },
];

async function readExamplesOnServer(): Promise<ExampleItem[]> {
  "use server";
  return [...exampleStore];
}

async function addExampleOnServer(formData: FormData): Promise<{ error?: string }> {
  "use server";
  const parsed = createExampleSchema.safeParse({
    title: formData.get("title"),
    category: formData.get("category") || "ssr",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ." };
  }

  exampleStore.unshift({
    id: `ex-${Date.now()}`,
    title: parsed.data.title,
    category: parsed.data.category,
    completed: false,
    createdAt: new Date().toISOString(),
  });

  return {};
}

async function toggleExampleOnServer(id: string): Promise<void> {
  "use server";
  const target = exampleStore.find((item) => item.id === id);
  if (target) {
    target.completed = !target.completed;
  }
}

export const getExamplesQuery = query(readExamplesOnServer, "examples-list");
export const createExampleAction = action(addExampleOnServer, "create-example");
export const toggleExampleAction = action(toggleExampleOnServer, "toggle-example");
