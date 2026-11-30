import { Title } from "@solidjs/meta";
import type { RouteDefinition } from "@solidjs/router";
import { ExampleDashboard } from "@/features/example/components/example-dashboard";
import { getExamplesQuery } from "@/features/example/services/example.service";
import { MainLayout } from "@/layouts/main-layout";

export const route = {
  preload: () => getExamplesQuery(),
} satisfies RouteDefinition;

export default function HomePage() {
  return (
    <MainLayout>
      <Title>SolidStart Production Template</Title>
      <ExampleDashboard />
    </MainLayout>
  );
}
