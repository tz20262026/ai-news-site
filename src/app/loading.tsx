/** トップページ（src/app/page.tsx）遷移中に表示するスケルトンUI。
 * ヒーローバナー・ガイドセクション・記事グリッド＋サイドバーの実レイアウトに近い形で
 * レイアウトシフトを防ぎつつ、白画面による体感速度の悪化を避ける。 */
export default function HomeLoading() {
  return (
    <div className="animate-pulse">
      {/* ヒーローバナー分のスケルトン */}
      <div className="mb-7 h-48 sm:h-40 rounded-2xl bg-gray-200 dark:bg-gray-800" />

      {/* ガイドセクション分のスケルトン */}
      <div className="mb-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-16 rounded-xl bg-gray-200 dark:bg-gray-800"
          />
        ))}
      </div>

      {/* 2カラムグリッド（PC: 記事＋サイドバー） */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
        {/* メイン: 記事カードグリッドのスケルトン */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="w-full h-40 bg-gray-200 dark:bg-gray-800" />
              <div className="p-4 space-y-2">
                <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-800" />
                <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
                <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
                <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-800" />
              </div>
            </div>
          ))}
        </div>

        {/* サイドバー分のスケルトン（PCのみ） */}
        <aside className="hidden lg:flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-40 rounded-xl bg-gray-200 dark:bg-gray-800"
            />
          ))}
        </aside>
      </div>
    </div>
  );
}
