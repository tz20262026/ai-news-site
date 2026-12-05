"use client";

import { useEffect } from "react";
import Link from "next/link";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

// ルートレベルのグローバルエラーバウンダリ。
// レンダリング中に例外が発生した場合、Next.jsの素朴なデフォルト画面の代わりにこれが表示される。
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // 監視目的でコンソールに出力（Sentry等の外部サービスは未導入のため console.error のみ）
    console.error("[app/error.tsx] レンダリングエラー:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-16 sm:py-24">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-sm p-6 sm:p-10">
        <p className="text-5xl sm:text-6xl mb-4" aria-hidden="true">
          ⚠️
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-3">
          エラーが発生しました
        </h1>
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-200 leading-relaxed mb-8">
          予期しない問題が発生し、ページを表示できませんでした。
          <br />
          お手数ですが、再読み込みまたはホームへの移動をお試しください。
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            🔄 再読み込み
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 px-5 py-2.5 rounded-xl transition-colors"
          >
            🏠 ホームに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
