import type { Metadata } from "next";
import Link from "next/link";
import AffiliateSectionAiNews from "@/components/AffiliateSectionAiNews";
import RelatedGuides from "@/components/RelatedGuides";
import RakutenBookPicks from "@/components/RakutenBookPicks";

const CANONICAL = "https://ai-news-site-wheat.vercel.app/perplexity-vs-google-kensaku";

export const metadata: Metadata = {
  title: "Perplexity vs 通常の検索エンジン(Google) 比較2026【AI検索は何が違う？】",
  description:
    "AI検索エンジンPerplexityと従来のGoogle検索の違いを2026年版で比較。引用付き回答・リアルタイム検索・無料/有料プランの違いと、どちらを使うべきかの判断基準を解説。",
  keywords: [
    "Perplexity vs Google",
    "Perplexity 検索エンジン 違い",
    "AI検索 従来の検索 比較",
    "Perplexity 使い方 2026",
    "Perplexity 無料 有料",
    "AI検索エンジン おすすめ",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Perplexity vs 通常の検索エンジン(Google) 比較2026",
    description: "AI検索Perplexityと従来のGoogle検索、何が違ってどう使い分ける？",
    type: "article",
    locale: "ja_JP",
    url: CANONICAL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Perplexity vs Google検索 比較2026",
    description: "AI検索は従来の検索と何が違う？徹底比較。",
  },
};

interface CompareItem {
  aspect: string;
  perplexity: string;
  google: string;
  winner: "perplexity" | "google" | "tie";
}

const COMPARISONS: CompareItem[] = [
  {
    aspect: "基本の仕組み",
    perplexity: "AIがWebをリアルタイムに検索し、要点を『直接回答』として合成する",
    google: "関連しそうなページのリンク一覧を表示し、ユーザー自身が読んで判断する",
    winner: "tie",
  },
  {
    aspect: "回答のスピード感",
    perplexity: "1回の質問でまとまった答えが得られる（複数ページを読む手間が減る）",
    google: "複数のリンクを開いて自分で情報をつなぎ合わせる必要がある",
    winner: "perplexity",
  },
  {
    aspect: "情報源の確認しやすさ",
    perplexity: "回答に引用元（出典）が番号付きで明示される",
    google: "検索結果一覧＝出典そのものなので、どのページの情報かは明確",
    winner: "tie",
  },
  {
    aspect: "情報の網羅性・広さ",
    perplexity: "AIが要約した範囲に絞られるため、意図しない情報は漏れる場合がある",
    google: "数百万件規模のインデックスから幅広く・偶然の発見も含めて探せる",
    winner: "google",
  },
  {
    aspect: "最新ニュース・速報性",
    perplexity: "リアルタイムのWeb検索結果をもとに要約するため速報にも対応",
    google: "検索結果自体は速いが、内容の取捨選択はユーザー次第",
    winner: "tie",
  },
  {
    aspect: "無料での使いやすさ",
    perplexity: "無料で基本的な検索＋引用付き回答が使える（高度な検索は日次制限あり）",
    google: "検索自体は完全無料で制限なし",
    winner: "google",
  },
  {
    aspect: "有料プランの価値",
    perplexity: "Pro（月$20）でGPT-4o・Claude等の高性能モデル・ファイルアップロード・API利用が解放",
    google: "検索自体に有料プランはない（AI Overviewsは無料範囲に統合）",
    winner: "perplexity",
  },
  {
    aspect: "広告の有無",
    perplexity: "2026年2月に広告統合型モデルを廃止しサブスクリプション中心に移行",
    google: "検索結果に広告枠が表示される（無料の収益源）",
    winner: "tie",
  },
];

interface FAQ {
  question: string;
  answer: string;
}

const FAQS: FAQ[] = [
  {
    question: "PerplexityはGoogle検索の代わりになりますか？",
    answer:
      "「調べてすぐ答えが欲しい」場面ではPerplexityの方が速く感じられます。ただし、ショッピング比較・地図検索・幅広い情報源からじっくり探したい場面では従来のGoogle検索の網羅性が有利です。実際には両方を場面で使い分けるのが効率的で、Perplexityだけに完全移行する必要はありません。",
  },
  {
    question: "Perplexityの回答は信頼できますか？",
    answer:
      "Perplexityは回答に引用元を明示するため、気になる箇所は出典ページに飛んで確認できます。これは従来の検索エンジンにはない強みです。ただし要約の過程で情報が単純化されることもあるため、重要な意思決定に使う際は必ず引用元の一次情報も確認することをおすすめします。",
  },
  {
    question: "無料プランでどこまで使えますか？",
    answer:
      "無料プランでも基本的な検索と引用付き回答は使い放題に近い形で利用できますが、より高性能なモデルを使う『高度な検索(Pro Search)』は1日あたりの回数に制限があります。日常的な調べもの程度なら無料プランで十分なケースが多いです。",
  },
  {
    question: "Perplexity ProとChatGPT Plusはどちらを契約すべきですか？",
    answer:
      "『検索・調査・引用付きファクトチェック』が中心ならPerplexity Pro、『文章作成・画像生成・コーディングなど幅広い作業』が中心ならChatGPT Plusが向いています。研究・リサーチ業務が多い人はPerplexity Pro、クリエイティブ作業が多い人はChatGPT Plusという住み分けで考えると選びやすいです。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Perplexity vs 通常の検索エンジン(Google) 比較2026【AI検索は何が違う？】",
  description:
    "AI検索エンジンPerplexityと従来のGoogle検索の違いを2026年版で比較。引用付き回答・リアルタイム検索・無料/有料プランの違いを解説。",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  inLanguage: "ja",
  isAccessibleForFree: true,
  url: CANONICAL,
  author: { "@type": "Organization", name: "AI News Japan", url: "https://ai-news-site-wheat.vercel.app" },
  publisher: {
    "@type": "Organization",
    name: "AI News Japan",
    url: "https://ai-news-site-wheat.vercel.app",
    logo: { "@type": "ImageObject", url: "https://ai-news-site-wheat.vercel.app/opengraph-image", width: 1200, height: 630 },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://ai-news-site-wheat.vercel.app" },
    { "@type": "ListItem", position: 2, name: "Perplexity vs Google検索 比較", item: CANONICAL },
  ],
};

export default function Page() {
  return (
    <main className="bg-gray-950 min-h-screen text-gray-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* パンくず */}
        <nav aria-label="パンくずリスト" className="mb-6 text-xs text-gray-300">
          <Link href="/" className="hover:text-blue-400 transition-colors">ホーム</Link>
          <span className="mx-1.5">/</span>
          <span className="text-gray-300">Perplexity vs Google検索 比較</span>
        </nav>

        {/* ヒーロー */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full px-4 py-1 mb-4">
            🔎 2026年最新版
          </span>
          <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
            Perplexity <span className="text-gray-300">vs</span> 通常の検索エンジン
            <br />
            <span className="text-xl text-gray-300 font-bold">【AI検索は従来の検索と何が違う？】</span>
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            「リンク一覧を見て自分で調べる」Googleと、<br />
            「AIが要約して直接答える」Perplexity。違いと使い分け方を解説します。
          </p>
        </div>

        {/* 概要 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-cyan-500 pl-3">📌 一番の違い：「探す」か「答えをもらう」か</h2>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 text-sm text-gray-300 leading-relaxed space-y-3">
            <p>
              Googleなどの従来の検索エンジンは、関連度の高いページのリンクを一覧表示し、どの情報を信じるかはユーザー自身が複数ページを読んで判断します。
            </p>
            <p>
              Perplexityは、AIがリアルタイムにWebを検索したうえで内容を要約し、引用元（出典）を明示しながら「直接の答え」を返します。調べる手間を減らしたい場面に向いています。
            </p>
            <p className="text-cyan-300 font-bold">
              「サクッと答えが欲しい」ならPerplexity、「幅広く・偶然の発見も含めて探したい」ならGoogle、が基本の使い分けです。
            </p>
          </div>
        </section>

        {/* 比較表 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-cyan-500 pl-3">⚔️ Perplexity vs Google検索 徹底比較</h2>
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-gray-800 text-xs font-bold text-gray-300 p-3">
              <div>比較項目</div>
              <div className="text-cyan-300">🔎 Perplexity</div>
              <div className="text-yellow-400">🌐 Google検索</div>
            </div>
            {COMPARISONS.map((c, i) => (
              <div key={i} className={`grid grid-cols-3 p-3 text-xs border-t border-gray-700/50 ${i % 2 === 0 ? "bg-gray-900" : "bg-gray-800/30"}`}>
                <div className="text-gray-300 font-bold pr-2">{c.aspect}</div>
                <div className={`pr-2 ${c.winner === "perplexity" ? "text-cyan-300 font-bold" : "text-gray-300"}`}>
                  {c.winner === "perplexity" && <span className="text-cyan-400">✓ </span>}
                  {c.perplexity}
                </div>
                <div className={`${c.winner === "google" ? "text-yellow-300 font-bold" : "text-gray-300"}`}>
                  {c.winner === "google" && <span className="text-yellow-400">✓ </span>}
                  {c.google}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 使い分けシーン */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-cyan-500 pl-3">🎯 シーン別：どっちを使う？</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-cyan-500/30 rounded-xl p-5">
              <p className="text-cyan-300 font-black text-sm mb-2">🔎 Perplexityが向いている</p>
              <ul className="text-xs text-gray-300 space-y-1.5 leading-relaxed">
                <li>複数の情報を比較した要約がすぐ欲しい</li>
                <li>調査レポート・レビューのファクトチェックをしたい</li>
                <li>出典を明示した引用付きの回答が欲しい</li>
              </ul>
            </div>
            <div className="bg-gray-900 border border-yellow-500/30 rounded-xl p-5">
              <p className="text-yellow-400 font-black text-sm mb-2">🌐 Google検索が向いている</p>
              <ul className="text-xs text-gray-300 space-y-1.5 leading-relaxed">
                <li>ショッピング・地図・画像など検索以外の機能を使いたい</li>
                <li>特定の公式サイト・ページそのものに直接アクセスしたい</li>
                <li>偶然の発見（セレンディピティ）も含めて幅広く探したい</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mb-12 bg-gradient-to-r from-cyan-900/20 to-slate-900 border border-cyan-500/30 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold text-white mb-2">🔍 Perplexityの使い方をもっと詳しく</h2>
          <p className="text-gray-300 text-sm mb-4">
            無料機能・有料プランの価値・ChatGPTとの違いを完全解説。
          </p>
          <Link href="/perplexity-guide" className="inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm">
            Perplexity完全ガイドを読む →
          </Link>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-cyan-500 pl-3">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-gray-900 border border-gray-700 rounded-xl p-4">
                <p className="text-white font-bold text-sm mb-2">Q. {faq.question}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 他の比較記事への内部リンク */}
        <section className="mb-12 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3">あわせて読みたい比較記事</p>
          <div className="flex flex-col gap-2">
            <Link href="/chatgpt-plus-claude-pro-gemini-advanced-hikaku" className="text-sm text-gray-200 hover:text-cyan-400 transition-colors">
              → ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較【結局どれに課金すべき？】
            </Link>
            <Link href="/notion-ai-vs-chatgpt" className="text-sm text-gray-200 hover:text-cyan-400 transition-colors">
              → Notion AI vs ChatGPT 比較【メモ・タスク管理にはどっちを使うべき？】
            </Link>
            <Link href="/ai-search-guide" className="text-sm text-gray-200 hover:text-cyan-400 transition-colors">
              → AI検索エンジン比較ガイド
            </Link>
          </div>
        </section>

        {/* 書籍リンク（楽天） */}
        <RakutenBookPicks
          heading="AI検索・情報収集術の本を探す"
          picks={[
            { title: "AI検索活用術の本", desc: "Perplexity等のAI検索エンジンを使った情報収集法の書籍を検索", query: "AI検索 情報収集 本" },
            { title: "リサーチ・ファクトチェックの本", desc: "正確な情報を見極めるリサーチ術の書籍を検索", query: "リサーチ ファクトチェック 本" },
          ]}
        />

        <RelatedGuides currentHref="/perplexity-vs-google-kensaku" />

        <div className="mt-8">
          <AffiliateSectionAiNews />
        </div>
      </div>
    </main>
  );
}
