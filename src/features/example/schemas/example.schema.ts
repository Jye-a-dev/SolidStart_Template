import { z } from "zod";

export const exampleCategorySchema = z.enum(["ssr", "reactivity", "validation"]);

export const exampleItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: exampleCategorySchema,
  completed: z.boolean(),
  createdAt: z.string(),
});

export const exampleListSchema = z.array(exampleItemSchema);

export const createExampleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Tiêu đề phải có ít nhất 3 ký tự.")
    .max(80, "Tiêu đề tối đa 80 ký tự."),
  category: exampleCategorySchema.default("ssr"),
});

export type CreateExampleSchemaInput = z.infer<typeof createExampleSchema>;
