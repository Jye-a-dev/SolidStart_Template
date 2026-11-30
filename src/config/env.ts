import { z } from "zod";

const clientEnvSchema = z.object({
  VITE_APP_URL: z.url().default("http://localhost:5000"),
  VITE_API_BASE_URL: z.url().default("http://localhost:8000/api"),
});

function parseEnv() {
  const raw = {
    VITE_APP_URL: import.meta.env.VITE_APP_URL,
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  };

  const result = clientEnvSchema.safeParse(raw);

  if (!result.success) {
    const formatted = z.flattenError(result.error);
    throw new Error(
      `[env] Invalid environment variables: ${JSON.stringify(formatted.fieldErrors)}`,
    );
  }

  return result.data;
}

export const env = parseEnv();
