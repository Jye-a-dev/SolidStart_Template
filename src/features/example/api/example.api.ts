import { httpRequest } from "@/lib/http";
import { exampleListSchema } from "@/features/example/schemas/example.schema";
import type { ExampleItem } from "@/features/example/types/example.types";

/**
 * External REST API adapter validated with Zod.
 */
export async function fetchRemoteExamples(): Promise<ExampleItem[]> {
  return httpRequest("/examples", {
    method: "GET",
    schema: exampleListSchema,
  });
}
