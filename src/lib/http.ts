import type { ZodType } from "zod";
import { env } from "@/config/env";
import type { ApiError } from "@/types/api";

export interface HttpRequestOptions<TOutput> extends RequestInit {
  schema?: ZodType<TOutput>;
}

/**
 * Type-safe fetch wrapper with base URL resolution and optional Zod response validation.
 */
export async function httpRequest<TOutput>(
  endpoint: string,
  options: HttpRequestOptions<TOutput> = {},
): Promise<TOutput> {
  const { schema, headers, ...init } = options;
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${env.VITE_API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  });

  if (!response.ok) {
    const error: ApiError = {
      status: response.status,
      message: response.statusText || "Request failed",
    };
    throw new Error(`[http] ${error.status}: ${error.message}`);
  }

  const json: unknown = await response.json();

  if (schema) {
    return schema.parse(json);
  }

  return json as TOutput;
}
