import { z } from "zod";
import { parseTagsInput } from "./format";
import type { FieldErrors, MemoInput, MemoQuery, Result } from "./types";

const titleSchema = z
    .string()
    .trim()
    .min(1, { error: "タイトルを入力してください" })
    .max(100, { error: "タイトルは100文字以内で入力してください" });

const bodySchema = z
    .string()
    .trim()
    .max(5000, { error: "本文は5000文字以内で入力してください" });

const tagsSchema = z
    .array(z.string().trim().min(1).max(20, { error: "タグは20文字以内で入力してください" }))
    .max(5, { error: "タグは5個以内で入力してください" });

export const memoFormSchema = z.object({
  title: titleSchema,
  body: bodySchema,
  tags: z
    .string()
    .transform((value) => parseTagsInput(value))
    .pipe(tagsSchema),
  pinned: z.boolean(),
});

export type MemoFormValues = z.infer<typeof memoFormSchema>;
export type MemoFormInput = z.input<typeof memoFormSchema>;

export const memoApiSchema = z.object({
  title: titleSchema,
  body: bodySchema.default(""),
  tags: tagsSchema.default([]),
  pinned: z.boolean().default(false),
});

export const memoQuerySchema = z.object({
  q: z.string().trim().max(100).optional().catch(undefined),
  tag: z.string().trim().max(20).optional().catch(undefined),
  sort: z.enum(["newest", "oldest", "title"]).catch("newest"),
});

export function parseMemoQuery(
  raw: Record<string, string | string[] | undefined>,
): MemoQuery {
  const single = (value: string | string[] | undefined): string | undefined =>
    Array.isArray(value) ? value[0] : value;

  const parsed = memoQuerySchema.parse({
    q: single(raw.q),
    tag: single(raw.tag),
    sort: single(raw.sort),
  });

  return {
    q: parsed.q || undefined,
    tag: parsed.tag || undefined,
    sort: parsed.sort,
  };
}

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "_form");
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fieldErrors;
}

export function parseMemoForm(input: unknown): Result<MemoInput, FieldErrors> {
  const result = memoFormSchema.safeParse(input);
  if (!result.success) {
    return { ok: false, error: toFieldErrors(result.error) };
  }
  return { ok: true, value: result.data };
}