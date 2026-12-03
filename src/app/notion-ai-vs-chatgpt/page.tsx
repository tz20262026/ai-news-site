import type { Metadata } from "next";
import Link from "next/link";
import AffiliateSectionAiNews from "@/components/AffiliateSectionAiNews";
import RelatedGuides from "@/components/RelatedGuides";
import RakutenBookPicks from "@/components/RakutenBookPicks";

const CANONICAL = "https://ai-news-site-wheat.vercel.app/notion-ai-vs-chatgpt";

export const metadata: Metadata = {
  title: "Notion AI vs ChatGPT 比較2026【メモ・タスク管理にはどっちを使うべき？】",
  description:
    "Notion AIとChatGPTの違いを2026年版で比較。料金プラン・できること・メモ/タスク管理での使い分け方を解説。両方使うべき人の組み合わせ方も紹介します。",
  keywords: [
    "Notion AI vs ChatGPT",
    "Notion AI ChatGPT 違い",
    "Notion AI 料金",
    "メモ管理 AI どっち",
    "タスク管理 AI 比較",
    "Notion AI 使い方 2026",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Notion AI vs ChatGPT 比較2026【どっちを使うべき？】",
    description: "Notion AIとChatGPTの違い・料金・使い分け方を徹底比較。",
    type: "article",
    locale: "ja_JP",
    url: CANONICAL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Notion AI vs ChatGPT 比較2026",
    description: "メモ・タスク管理にはどっちを使うべき？徹底比較。",
  },
};

interface CompareItem {
  aspect: string;
  notion: string;
  chatgpt: string;
  winner: "notion" | "chatgpt" | "tie";
}

const COMPARISONS: CompareItem[] = [
  {
    aspect: "基本の立ち位置",
    notion: "メモ・ドキュメント・DB管理ツールにAIが組み込まれている",
    chatgpt: "単体の汎用AIチャット。メモ管理機能そのものは持たない",
    winner: "tie",
  },
  {
    aspect: "料金（本格活用時）",
    notion: "Businessプラン 月3,150円/ユーザーでAI機能フル活用",
    chatgpt: "Plus 月$20（約3,000円）で制限緩和",
    winner: "tie",
  },
  {
    aspect: "無料でできること",
    notion: "Free/Plusプランでも試用枠（合計20回まで）でAI機能を試せる",
    chatgpt: "無料プランでも毎日一定数のメッセージを送れる",
    winner: "tie",
  },
  {
    aspect: "既存データとの連携",
    notion: "自分のNotion内のメモ・DBを横断検索して即答（Notion Q&A）",
    chatgpt: "基本はその場の会話のみ。外部データ連携は追加設定が必要",
    winner: "notion",
  },
  {
    aspect: "自由な会話・調査",
    notion: "ドキュメント作成の延長としての補助が中心",
    chatgpt: "幅広い話題・雑談・複雑な推論まで柔軟に対応",
    winner: "chatgpt",
  },
  {
    aspect: "タスク管理との統合",
    notion: "データベース・カンバン・カレンダーと直結してタスク化できる",
    chatgpt: "タスク化の提案はできるが、実際の管理機能は持たない",
    winner: "notion",
  },
  {
    aspect: "自律型AIエージェント",
    notion: "Notion AI Agentsが社内データを使って自律的に作業を進める",
    chatgpt: "Tasksやカスタムエージェント機能で一部自律実行に対応",
    winner: "tie",
  },
  {
    aspect: "複数モデルの使い分け",
    notion: "内部でGPT-4oやClaude 3.7 Sonnetなど複数モデルを切り替え可能",
    chatgpt: "OpenAIのモデル（GPT-4o/GPT-5系）に特化",
    winner: "notion",
  },
];

interface FAQ {
  question: string;
  answer: string;
}

const FAQS: FAQ[] = [
  {
    question: "Notion AIとChatGPTはどちらを使うべきですか？",
    answer:
      "すでにNotionでメモ・タスク・社内ドキュメントを管理しているなら、そのままNotion AIを使うのが効率的です。一方で、Notionを使っていない、または雑談・調査・画像生成まで含めて幅広くAIを使いたい場合はChatGPTが向いています。実際には『メモ・タスクの整理はNotion AI、それ以外の調べものや文章の下書きはChatGPT』と役割分担している人が多いです。",
  },
  {
    question: "Notion AIは無料で使えますか？",
    answer:
      "Notionの無料プラン・Plusプランでも、合計20回までAI機能を試用できます。本格的に毎日AI機能を使いたい場合はBusinessプラン（月3,150円/ユーザー、年払い時）以上への移行が前提になります。たまにしか使わないなら無料枠の範囲でも十分なケースがあります。",
  },
  {
    question: "ChatGPTの内容をNotionに転記する必要がありますか？",
    answer:
      "手動でのコピー＆ペーストでも運用できますが、Notion公式のChatGPT連携や、NotionのAPIを使った自動化（Zapier・Make等）を組むことで、ChatGPTで作った文章やアイデアを自動でNotionのページに追加する仕組みも作れます。頻繁に転記するなら自動化を検討する価値があります。",
  },
  {
    question: "Notion AIとChatGPTを両方契約するのは無駄ですか？",
    answer:
      "無駄ではありません。Notion AI（Business以上）はドキュメント管理と一体化した『整理・検索』の文脈で強く、ChatGPT Plusは『ゼロから考える・調べる・画像を作る』文脈で強いため、用途が被りにくいです。チームでNotionを情報基盤として使っている場合は、両方契約してもコスト以上の生産性向上が見込めます。",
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
  headline: "Notion AI vs ChatGPT 比較2026【メモ・タスク管理にはどっちを使うべき？】",
  description:
    "Notion AIとChatGPTの違いを2026年版で比較。料金プラン・できること・メモ/タスク管理での使い分け方を解説。",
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
    { "@type": "ListItem", position: 2, name: "Notion AI vs ChatGPT 比較", item: CANONICAL },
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
          <span className="text-gray-300">Notion AI vs ChatGPT 比較</span>
        </nav>

        {/* ヒーロー */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full px-4 py-1 mb-4">
            📝 2026年最新版
          </span>
          <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
            Notion AI <span className="text-gray-300">vs</span> ChatGPT
            <br />
            <span className="text-xl text-gray-300 font-bold">【メモ・タスク管理にはどっちを使うべき？】</span>
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            「ドキュメント管理に組み込まれたAI」と「単体の汎用AI」。<br />
            役割が違う2つのツールを比較し、使い分け方を整理しました。
          </p>
        </div>

        {/* 概要 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-indigo-500 pl-3">📌 まず結論：役割が違うので併用が最適</h2>
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 text-sm text-gray-300 leading-relaxed space-y-3">
            <p>
              Notion AIは「すでにあるメモ・タスク・社内ドキュメントの整理・検索・要約」が得意です。Notionの中にデータが蓄積されていればいるほど威力を発揮します。
            </p>
            <p>
              ChatGPTは「ゼロから考える・調べる・文章や画像を作る」ための汎用AIです。Notionを使っていない作業や、雑談レベルの相談にも柔軟に対応します。
            </p>
            <p className="text-indigo-300 font-bold">
              すでにNotionで情報管理をしているなら、整理はNotion AI・発想や下書きはChatGPTという組み合わせが最も無駄がありません。
            </p>
          </div>
        </section>

        {/* 比較表 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-indigo-500 pl-3">⚔️ Notion AI vs ChatGPT 徹底比較</h2>
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-gray-800 text-xs font-bold text-gray-300 p-3">
              <div>比較項目</div>
              <div className="text-indigo-300">📝 Notion AI</div>
              <div className="text-emerald-400">💬 ChatGPT</div>
            </div>
            {COMPARISONS.map((c, i) => (
              <div key={i} className={`grid grid-cols-3 p-3 text-xs border-t border-gray-700/50 ${i % 2 === 0 ? "bg-gray-900" : "bg-gray-800/30"}`}>
                <div className="text-gray-300 font-bold pr-2">{c.aspect}</div>
                <div className={`pr-2 ${c.winner === "notion" ? "text-indigo-300 font-bold" : "text-gray-300"}`}>
                  {c.winner === "notion" && <span className="text-indigo-400">✓ </span>}
                  {c.notion}
                </div>
                <div className={`${c.winner === "chatgpt" ? "text-emerald-300 font-bold" : "text-gray-300"}`}>
                  {c.winner === "chatgpt" && <span className="text-emerald-400">✓ </span>}
                  {c.chatgpt}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 料金プラン早見表 */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4 border-l-4 border-indigo-500 pl-3">💰 2026年の料金プラン早見表</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-indigo-500/30 rounded-xl p-5">
              <p className="text-indigo-300 font-black text-sm mb-2">Notion AI</p>
              <ul className="text-xs text-gray-300 space-y-1.5 leading-relaxed">
                <li>Free / Plus：試用枠のみ（合計20回まで）</li>
                <li>Business：月3,150円/ユーザーでAI機能フル活用＋AI Agents</li>
                <li>カスタムエージェントは従量課金（月1,000クレジットあたり$10）</li>
              </ul>
            </div>
            <div className="bg-gray-900 border border-emerald-500/30 rounded-xl p-5">
              <p className="text-emerald-400 font-black text-sm mb-2">ChatGPT</p>
              <ul className="text-xs text-gray-300 space-y-1.5 leading-relaxed">
                <li>無料プラン：GPT-4o miniなど基本機能を利用可</li>
                <li>Plus：月$20で高性能モデル・画像生成・データ分析が解放</li>
                <li>Team/Businessプランで組織利用にも対応</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mb-12 bg-gradient-to-r from-indigo-900/20 to-emerald-900/20 border border-indigo-500/30 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold text-white mb-2">📘 Notion AIの全機能を詳しく知る</h2>
          <p className="text-gray-300 text-sm mb-4">
            料金プラン・活用法・できることを網羅した完全ガイドはこちら。
          </p>
          <Link href="/notion-ai-guide" className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm">
            Notion AI活用ガイドを読む →
          </Link>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-indigo-500 pl-3">よくある質問（FAQ）</h2>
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
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">あわせて読みたい比較記事</p>
          <div className="flex flex-col gap-2">
            <Link href="/chatgpt-plus-claude-pro-gemini-advanced-hikaku" className="text-sm text-gray-200 hover:text-indigo-400 transition-colors">
              → ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較【結局どれに課金すべき？】
            </Link>
            <Link href="/ai-tools-comparison" className="text-sm text-gray-200 hover:text-indigo-400 transition-colors">
              → 主要AIツール徹底比較2026年版（5大AIツール）
            </Link>
          </div>
        </section>

        {/* 書籍リンク（楽天） */}
        <RakutenBookPicks
          heading="Notion・ChatGPT活用術の本を探す"
          picks={[
            { title: "Notion活用術の本", desc: "メモ・タスク管理・データベース構築の実践書を検索", query: "Notion 使い方 活用 本" },
            { title: "ChatGPT 使いこなし本", desc: "プロンプトの書き方・業務活用例をまとめた書籍を検索", query: "ChatGPT 使いこなし 本" },
          ]}
        />

        <RelatedGuides currentHref="/notion-ai-vs-chatgpt" />

        <div className="mt-8">
          <AffiliateSectionAiNews />
        </div>
      </div>
    </main>
  );
}
