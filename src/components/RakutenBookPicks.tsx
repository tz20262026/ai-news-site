// 比較記事の末尾に置く「関連書籍を楽天市場で探す」セクション。
// 既存の RakutenAiNewsPicks.tsx と同じ楽天アフィリエイトID(55a43f8e.d3c105e6.55a43f8f.a9af72fc)を流用。
// 新規ASP提携は増やさず、既存の楽天提携だけで比較記事群に書籍導線を追加する目的のコンポーネント(2026-12-01新設)。
"use client";

/** 楽天アフィリエイトの共通トラッキングID(RakutenAiNewsPicksと同一) */
const AFF_ID = "55a43f8e.d3c105e6.55a43f8f.a9af72fc";

/** 楽天市場の商品検索結果ページを楽天アフィリエイト経由のURLに変換する */
function rakutenSearchLink(query: string): string {
  const target = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(query)}/`;
  return `https://hb.afl.rakuten.co.jp/hgc/${AFF_ID}/?pc=${encodeURIComponent(target)}&m=${encodeURIComponent(target)}&link_type=picttext`;
}

/** 書籍紹介カード1件分のデータ型 */
export type BookPick = {
  /** 表示するタイトル(書籍名そのものではなく検索テーマ名) */
  title: string;
  /** カードの説明文 */
  desc: string;
  /** 楽天市場での検索クエリ */
  query: string;
};

type Props = {
  /** セクションの見出し */
  heading?: string;
  /** 紹介する書籍テーマのリスト */
  picks: BookPick[];
};

export default function RakutenBookPicks({ heading = "関連書籍を楽天市場で探す", picks }: Props) {
  return (
    <section className="py-10 px-4">
      <div className="max-w-3xl mx-auto rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-6">
        <span className="inline-block text-xs font-bold text-indigo-300 uppercase tracking-widest bg-indigo-400/10 px-3 py-1 rounded-full mb-3">
          [PR] 楽天市場
        </span>
        <h2 className="text-white font-black text-lg mb-4">{heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {picks.map((p) => (
            <a
              key={p.query}
              href={rakutenSearchLink(p.query)}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="flex flex-col gap-1.5 p-4 rounded-xl border border-slate-700 bg-slate-800/60 hover:border-indigo-400 hover:bg-slate-800 hover:-translate-y-0.5 transition-all duration-200"
            >
              <p className="text-white font-bold text-sm">📚 {p.title}</p>
              <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              <span className="text-indigo-300 text-xs font-bold mt-1">楽天市場で見る →</span>
            </a>
          ))}
        </div>
        <p className="text-slate-500 text-xs mt-4">
          ※ 本セクションは広告（楽天アフィリエイト）を含みます。価格・在庫・取り扱い書籍は変動するため、最新情報はリンク先でご確認ください
        </p>
      </div>
    </section>
  );
}
