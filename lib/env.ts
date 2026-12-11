import { z } from "zod";

/**
 * 環境変数を起動時に検証する。設定ミスを「実行時の謎エラー」ではなく
 * 「起動直後の分かりやすいエラー」にするための型付け。
 *
 * このファイルはサーバー側でのみ import すること。
 * MEMO_API_TOKEN のような秘密情報を Client Component に持ち込まない。
 */
const envSchema = z.object({
  // 未設定（undefined）を許可する。空文字は未設定として扱う
  MEMO_API_TOKEN: z.string().min(1).optional(),
  // NEXT_PUBLIC_ 付きはブラウザに公開される変数
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("Memo App"),
});

export const env = envSchema.parse({
  MEMO_API_TOKEN: process.env.MEMO_API_TOKEN || undefined,
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
});