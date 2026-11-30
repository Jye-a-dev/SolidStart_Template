export interface ExampleItem {
  id: string;
  title: string;
  category: "ssr" | "reactivity" | "validation";
  completed: boolean;
  createdAt: string;
}

export interface CreateExampleInput {
  title: string;
  category: ExampleItem["category"];
}
