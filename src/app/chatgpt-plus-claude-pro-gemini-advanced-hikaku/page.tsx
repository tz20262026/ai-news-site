import type { Metadata } from "next";
import Link from "next/link";
import AffiliateSectionAiNews from "@/components/AffiliateSectionAiNews";
import VcSectionAiNews from "@/components/VcSectionAiNews";
import RelatedGuides from "@/components/RelatedGuides";
import RakutenBookPicks from "@/components/RakutenBookPicks";

const CANONICAL = "https://ai-news-site-wheat.vercel.app/chatgpt-plus-claude-pro-gemini-advanced-hikaku";

export const metadata: Metadata = {
  title:
    "ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較2026年12月版【結局どれに課金すべき？】",
  description:
    "月額$20前後で並ぶChatGPT Plus・Claude Pro・Gemini Advancedを2026年12月時点の最新情報で比較。料金・コンテキスト長・得意分野・用途別のおすすめをプロが解説。無料プランの組み合わせ活用法も紹介。",
  keywords: [
    "ChatGPT Plus Claude Pro Gemini Advanced 比較",
    "ChatGPT Plus 料金",
    "Claude Pro 料金",
    "Gemini Advanced 料金",
    "どれに課金すべき",
    "AI有料プラン 比較 2026",
    "ChatGPT Claude Gemini どっち",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較2026年12月版",
    description:
      "月額$20前後で並ぶ3大AI有料プランを料金・性能・用途別おすすめで徹底比較。結局どれに課金すべきかが分かります。",
    type: "article",
    locale: "ja_JP",
    url: CANONICAL,
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較2026年12月版",
    description: "結局どれに課金すべき？3大AI有料プランを徹底比較。",
  },
};

interface PlanRow {
  id: string;
  name: string;
  maker: string;
  color: string;
  price: string;
  context: string;
  standout: string;
  bestFor: string;
}

const PLANS: PlanRow[] = [
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    maker: "OpenAI",
    color: "text-emerald-400",
    price: "$20/月（約3,000円）",
    context: "最大128,000トークン",
    standout: "画像生成（DALL-E 3）・データ分析・GPTs（カスタムAI）",
    bestFor: "画像生成も文章もコードも1本で済ませたい人",
  },
  {
    id: "claude",
    name: "Claude Pro",
    maker: "Anthropic",
    color: "text-orange-400",
    price: "$20/月（年払いなら実質$17/月相当）",
    context: "最大200,000トークン",
    standout: "長文処理の精度・コード品質・Projects機能",
    bestFor: "長文資料の読解・高品質な文章・コーディングが中心の人",
  },
  {
    id: "gemini",
    name: "Gemini Advanced",
    maker: "Google（Google One AI Premium）",
    color: "text-blue-400",
    price: "$19.99/月（Google One経由）",
    context: "最大1,000,000トークン（業界最長水準）",
    standout: "Gmail/Docs/Sheets連携・2TBストレージ込み",
    bestFor: "Google Workspaceを普段使いしている人・超長文を丸ごと読ませたい人",
  },
];

interface Scenario {
  icon: string;
  persona: string;
  pick: string;
  reason: string;
}

const SCENARIOS: Scenario[] = [
  {
    icon: "✍️",
    persona: "ブログ・SNS発信がメインの個人",
    pick: "Claude Pro",
    reason: "文章の一貫性・トーン調整の精度が高く、長文でも品質が落ちにくい。Projects機能で執筆中の資料をまとめて管理できる。",
  },
  {
    icon: "🎨",
    persona: "資料作成・画像も使う会社員",
    pick: "ChatGPT Plus",
    reason: "DALL-E 3での画像生成とデータ分析（Advanced Data Analysis）が標準装備。GPTsで業務特化の自分専用AIも作れる。",
  },
  {
    icon: "📁",
    persona: "Google Workspaceで仕事をしている人",
    pick: "Gemini Advanced",
    reason: "Gmail・Docs・Sheets・Driveを直接操作できるのはGeminiだけの強み。Google One 2TBストレージも同時に手に入る。",
  },
  {
    icon: "💻",
    persona: "コーディング・技術文書が中心の人",
    pick: "Claude Pro",
    reason: "200Kトークンの長いコンテキストでコードベース全体を読ませやすく、生成コードの品質評価も高い。",
  },
  {
    icon: "📚",
    persona: "1冊分の資料をまとめて分析したい人",
    pick: "Gemini Advanced",
    reason: "最大100万トークンという圧倒的なコンテキスト長で、長編小説や分厚い業務マニュアルも丸ごと読み込ませられる。",
  },
];

interface FAQ {
  question: string;
  answer: string;
}

const FAQS: FAQ[] = [
  {
    question: "ChatGPT Plus・Claude Pro・Gemini Advancedはどれも同じ値段ですか？",
    answer:
      "2026年12月時点では、ChatGPT Plusが月$20、Claude Proが月$20（年払いだと実質$17/月程度）、Gemini AdvancedはGoogle One AI Premiumとして月$19.99で、3つともほぼ同額です。価格差ではなく、得意分野と自分の使い方が合っているかで選ぶのが基本になります。",
  },
  {
    question: "1つだけ契約するなら、どれが一番コスパが良いですか？",
    answer:
      "汎用性で選ぶならChatGPT Plus、文章・コード品質を重視するならClaude Pro、Google系サービスを日常的に使っているならGemini Advancedがコスパ最高です。どれか1つで迷う場合は、まず3つとも無料プランを1〜2週間試してから、実際の自分の作業で一番ストレスが少なかったものに課金するのがおすすめです。",
  },
  {
    question: "無料プランだけで十分という人もいますか？",
    answer:
      "はい。月に数回〜数十回程度の利用であれば、ChatGPT・Claude・Geminiの無料プランを3つ併用するだけで、有料プラン1つ分以上の処理量をカバーできる場合があります。無料プランの上限に達したら別のツールに切り替える『ツール使い分け』は、2026年のコスト最適化として定着している方法です。",
  },
  {
    question: "複数同時に契約するメリットはありますか？",
    answer:
      "ヘビーユーザーには2つ同時契約も合理的です。例えば『文章・コードはClaude Pro、画像生成・Google連携はGemini Advanced』のように役割分担すると、月$40前後で死角のないAI環境が作れます。ただし3つ全部契約すると月$60近くになるため、まずは自分の利用頻度の高いタスクを1つに絞って検証するのが無駄がありません。",
  },
  {
    question: "途中でプランを解約・変更しても損はしませんか？",
    answer:
      "ChatGPT Plus・Claude Proはいずれも月単位のサブスクリプションで、解約すれば翌月から請求が止まります（違約金はありません）。Gemini AdvancedはGoogle One経由のため、Googleアカウントの支払い設定画面から同様に解約できます。年払いプランを選んでいる場合は残り期間の扱いが変わることがあるため、公式のキャンセルポリシーを契約前に確認しておくと安心です。",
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
  headline: "ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較2026年12月版【結局どれに課金すべき？】",
  description:
    "月額$20前後で並ぶChatGPT Plus・Claude Pro・Gemini Advancedを2026年12月時点の最新情報で比較。料金・コンテキスト長・得意分野・用途別のおすすめを解説。",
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
    { "@type": "ListItem", position: 2, name: "ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較", item: CANONICAL },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <main className="min-h-screen bg-gray-950 text-gray-200">
        {/* パンくず */}
        <nav aria-label="パンくずリスト" className="max-w-4xl mx-auto px-4 pt-6 text-xs text-gray-500">
          <Link href="/" className="hover:text-blue-400 transition-colors">ホーム</Link>
          <span className="mx-1.5">/</span>
          <span className="text-gray-400">ChatGPT Plus vs Claude Pro vs Gemini Advanced 比較</span>
        </nav>

        {/* ヒーロー */}
        <section className="py-10 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-400/10 px-4 py-1.5 rounded-full mb-4">
              2026年12月時点 最新比較
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              ChatGPT Plus vs Claude Pro vs Gemini Advanced
              <br />
              <span className="text-blue-400">結局どれに課金すべき？</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              3大AIの有料プランはどれも月額$20前後で横並び。価格では差がつかない今、
              「自分の使い方にどれが合っているか」で選ぶための比較表と用途別おすすめをまとめました。
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                { href: "#pricing", label: "料金・性能比較" },
                { href: "#scenario", label: "用途別おすすめ" },
                { href: "#combo", label: "無料プラン併用術" },
                { href: "#faq", label: "よくある質問" },
              ].map((item) => (
                <a key={item.href} href={item.href} className="text-xs font-bold px-4 py-2 rounded-full bg-slate-800 text-blue-300 border border-slate-700 hover:bg-slate-700 transition-colors">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 結論ボックス */}
        <section className="px-4 mb-4">
          <div className="max-w-4xl mx-auto rounded-2xl border border-blue-500/30 bg-blue-500/5 p-6">
            <p className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2">結論を先に</p>
            <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
              迷ったら<span className="text-emerald-400 font-bold">汎用性重視ならChatGPT Plus</span>、
              <span className="text-orange-400 font-bold">文章・コード品質重視ならClaude Pro</span>、
              <span className="text-blue-400 font-bold">Google Workspace連携重視ならGemini Advanced</span>。
              料金はほぼ同額なので「何に一番時間を使っているか」で決めるのが失敗しない選び方です。
            </p>
          </div>
        </section>

        {/* 料金・性能比較表 */}
        <section id="pricing" className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 text-center">料金・性能 徹底比較表</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-800">
              <table className="w-full min-w-[680px] text-sm">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800">
                    <th className="text-left px-4 py-3 text-gray-300 font-bold w-28">項目</th>
                    {PLANS.map((p) => (
                      <th key={p.id} className="px-4 py-3 text-center">
                        <div className={`font-black text-base ${p.color}`}>{p.name}</div>
                        <div className="text-gray-400 text-xs font-normal">{p.maker}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-800 bg-slate-950">
                    <td className="px-4 py-3 text-gray-300 font-bold text-xs">月額料金</td>
                    {PLANS.map((p) => <td key={p.id} className="px-4 py-3 text-center text-gray-300 text-xs">{p.price}</td>)}
                  </tr>
                  <tr className="border-b border-slate-800 bg-slate-900">
                    <td className="px-4 py-3 text-gray-300 font-bold text-xs">最大コンテキスト</td>
                    {PLANS.map((p) => <td key={p.id} className="px-4 py-3 text-center text-gray-300 text-xs">{p.context}</td>)}
                  </tr>
                  <tr className="border-b border-slate-800 bg-slate-950">
                    <td className="px-4 py-3 text-gray-300 font-bold text-xs">看板機能</td>
                    {PLANS.map((p) => <td key={p.id} className="px-4 py-3 text-center text-gray-300 text-xs">{p.standout}</td>)}
                  </tr>
                  <tr className="bg-slate-900">
                    <td className="px-4 py-3 text-gray-300 font-bold text-xs">向いている人</td>
                    {PLANS.map((p) => <td key={p.id} className="px-4 py-3 text-center text-gray-300 text-xs">{p.bestFor}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-xs mt-3 text-center">
              ※ 価格・仕様は2026年12月時点の公開情報に基づきます。各社の価格改定・キャンペーンは公式サイトで最新情報をご確認ください。
            </p>
          </div>
        </section>

        {/* 用途別おすすめ */}
        <section id="scenario" className="py-12 px-4 bg-slate-950">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">用途・ペルソナ別おすすめ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SCENARIOS.map((s) => (
                <div key={s.persona} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{s.icon}</span>
                    <h3 className="font-black text-white text-sm">{s.persona}</h3>
                  </div>
                  <div className="rounded-xl bg-blue-500/10 border border-blue-500/30 px-3 py-2.5 inline-block w-fit">
                    <span className="text-blue-300 font-black text-sm">→ {s.pick}</span>
                  </div>
                  <p className="text-gray-300 text-xs leading-relaxed">{s.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 無料プラン併用術 */}
        <section id="combo" className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-5 text-center">課金する前に：無料プラン併用で十分な人も多い</h2>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-3 text-sm text-gray-300 leading-relaxed">
              <p>
                ChatGPT・Claude・Geminiはいずれも無料プランが用意されています。利用頻度が「週に数回の質問」程度であれば、
                3つの無料プランを使い分けるだけで有料プラン1本分の処理量をカバーできることがあります。
              </p>
              <p>
                判断基準はシンプルです。<strong className="text-white">「無料プランの上限に毎回引っかかる」「毎日何十回も使う」状態になったら、そのツールだけ課金する。</strong>
                3つ全部に課金する必要はほとんどなく、自分が一番頻繁に・一番困る場面で使っているツールから1つずつ有料化するのが無駄のない進め方です。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-12 px-4 bg-slate-950">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">よくある質問（FAQ）</h2>
            <div className="flex flex-col gap-4">
              {FAQS.map((faq, index) => (
                <div key={index} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-black text-xs border border-blue-500/30 mt-0.5">Q</span>
                    <h3 className="font-black text-white text-sm sm:text-base leading-snug">{faq.question}</h3>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xs border border-emerald-500/30 mt-0.5">A</span>
                    <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 内部リンク：個別ガイドへ */}
        <section className="py-10 px-4">
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">もっと詳しく知る</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link href="/chatgpt-guide" className="px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/60 hover:border-emerald-500 transition-colors text-center">
                <span className="text-sm font-bold text-gray-200">🤖 ChatGPT完全ガイド</span>
              </Link>
              <Link href="/claude-guide" className="px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/60 hover:border-orange-500 transition-colors text-center">
                <span className="text-sm font-bold text-gray-200">🧠 Claude完全ガイド</span>
              </Link>
              <Link href="/gemini-guide" className="px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/60 hover:border-blue-500 transition-colors text-center">
                <span className="text-sm font-bold text-gray-200">✨ Gemini完全ガイド</span>
              </Link>
            </div>
            <div className="mt-3">
              <Link href="/ai-tools-comparison" className="text-xs text-blue-400 hover:underline">
                → Grok・Perplexityも含めた5大AIツール徹底比較はこちら
              </Link>
            </div>
          </div>
        </section>

        {/* 書籍リンク（楽天） */}
        <RakutenBookPicks
          heading="AIツールをもっと使いこなすための本を探す"
          picks={[
            { title: "ChatGPT 使いこなし本", desc: "プロンプトの書き方・業務活用例をまとめた入門〜実践書を検索", query: "ChatGPT 使いこなし 本" },
            { title: "Claude 活用術の本", desc: "Claudeでの文章作成・コーディング活用法を解説した書籍を検索", query: "Claude AI 活用 本" },
            { title: "Gemini 入門書", desc: "Google Gemini・Workspace連携の活用法を解説した書籍を検索", query: "Gemini AI 入門 本" },
            { title: "生成AI プロンプト集", desc: "業務で使えるプロンプトテンプレート集を検索", query: "生成AI プロンプト 本" },
          ]}
        />

        {/* 学習系の高単価広告（AIに課金する前にスキルを体系的に学びたい人向け） */}
        <VcSectionAiNews limit={3} />

        <div className="max-w-4xl mx-auto px-4 pb-4">
          <RelatedGuides currentHref="/chatgpt-plus-claude-pro-gemini-advanced-hikaku" />
        </div>
        <AffiliateSectionAiNews />
      </main>
    </>
  );
}
