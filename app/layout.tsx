import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { env } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: env.NEXT_PUBLIC_APP_NAME,
    template: `%s | ${env.NEXT_PUBLIC_APP_NAME}`
  },
  description: "TypeScript/Next.jsの学習用メモアプリ",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-base font-bold">
              {env.NEXT_PUBLIC_APP_NAME}
            </Link>
            <nav aria-label="メインナビゲーション" className="flex gap-4 text-sm">
              <Link href="/memos" className="hover:underline">
                メモ一覧
              </Link>
              <Link href="/memos/new" className="hover:underline">
                新規作成
              </Link>
            </nav>
          </div>
        </header>
        <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">{children}</div>
        <footer className="border-t border-zinc-200 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800">
          TypeScript/Next.jsの学習用メモアプリ
        </footer>
      </body>
    </html>
  );
}
