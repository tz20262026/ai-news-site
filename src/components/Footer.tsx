import Link from "next/link";
import SisterSites from "./SisterSites";

const GUIDE_LINKS = [
  { href: "/chatgpt-guide", label: "ChatGPT使い方" },
  { href: "/claude-guide", label: "Claude" },
  { href: "/gemini-guide", label: "Gemini" },
  { href: "/grok-guide", label: "Grok" },
  { href: "/perplexity-guide", label: "Perplexity" },
  { href: "/copilot-guide", label: "Copilot" },
  { href: "/midjourney-guide", label: "Midjourney" },
  { href: "/nano-banana-guide", label: "Nano Banana Pro" },
  { href: "/stable-diffusion-guide", label: "Stable Diffusion" },
  { href: "/ai-video-guide", label: "動画生成AI" },
  { href: "/ai-music-guide", label: "AI音楽生成" },
  { href: "/ai-coding-guide", label: "AIコーディング" },
  { href: "/ai-writing-guide", label: "AI文章作成" },
  { href: "/ai-english-guide", label: "AI英会話アプリ比較" },
  { href: "/ai-excel-guide", label: "Excel×AI活用" },
  { href: "/claude-ai-guide", label: "Claude AI完全ガイド" },
  { href: "/chatgpt-atlas-guide", label: "ChatGPT Atlas使い方" },
  { href: "/sora-guide", label: "Sora 2 使い方ガイド" },
  { href: "/gazou-ai-guide", label: "画像生成AI おすすめ7選" },
  { href: "/ai-image-guide", label: "AI画像生成完全ガイド" },
];

const TOOL_LINKS = [
  { href: "/ai-tools-guide", label: "無料AIツール15選" },
  { href: "/ai-tools-comparison", label: "AIツール比較" },
  { href: "/ai-image-comparison", label: "AI画像生成比較" },
  { href: "/tools", label: "ツール一覧" },
  { href: "/articles", label: "記事一覧" },
  { href: "/ai-fukugyou", label: "AI副業ガイド" },
  { href: "/ai-blog-automation", label: "AIブログ自動化ツール" },
  { href: "/chatgpt-prompt-guide", label: "プロンプト集" },
  { href: "/ai-agent-guide", label: "AIエージェント" },
  { href: "/notebooklm-guide", label: "NotebookLM" },
  { href: "/ai-shikaku-guide", label: "AI資格・検定比較ガイド" },
  { href: "/ai-side-job", label: "AIを使った副業5選" },
  { href: "/ai-job-loss-guide", label: "AIと仕事の将来ガイド" },
  { href: "/chatgpt-plus-claude-pro-gemini-advanced-hikaku", label: "ChatGPT Plus・Claude Pro・Gemini Advanced比較" },
  { href: "/notion-ai-vs-chatgpt", label: "Notion AI vs ChatGPT" },
  { href: "/perplexity-vs-google-kensaku", label: "Perplexity vs Google検索" },
];

const SECURITY_LINKS = [
  { href: "/nordvpn-guide", label: "NordVPN完全ガイド" },
  { href: "/nordvpn-wifi-anzen", label: "公共Wi-Fiを安全に使うガイド" },
  { href: "/suikavpn-guide", label: "スイカVPN完全ガイド" },
  { href: "/saily-esim-guide", label: "Saily eSIM完全ガイド" },
  { href: "/saily-esim-ai-tabi", label: "AI旅行×eSIM活用ガイド" },
  { href: "/xserver-wordpress-guide", label: "XServer for WordPress" },
];

const SITE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/tags", label: "タグ一覧" },
  { href: "/partners", label: "パートナー" },
  { href: "/rss", label: "RSS購読" },
  { href: "/widget", label: "🎁 無料ウィジェット配布中" },
  { href: "/privacy", label: "プライバシーポリシー" },
  { href: "/tokushoho", label: "特定商取引法" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10">
        {/* ロゴ */}
        <div className="flex items-center gap-2 mb-8">
          <span className="text-xs font-bold bg-blue-500 text-white px-2 py-0.5 rounded">AI</span>
          <span className="text-white font-bold text-lg">News Japan</span>
        </div>

        {/* 4カラムリンク */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* ガイド */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">AIガイド</p>
            <ul className="space-y-2.5">
              {GUIDE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-300 hover:text-white transition-colors block py-0.5"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ツール・サービス */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">ツール・サービス</p>
            <ul className="space-y-2.5">
              {TOOL_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-300 hover:text-white transition-colors block py-0.5"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* サイト情報 */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">サイト情報</p>
            <ul className="space-y-2.5">
              {SITE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-300 hover:text-white transition-colors block py-0.5"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* セキュリティ・VPN */}
          <div>
            <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-3">セキュリティ・VPN</p>
            <ul className="space-y-2.5">
              {SECURITY_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-300 hover:text-white transition-colors block py-0.5"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 姉妹サイト（相互リンク） */}
        <SisterSites />

        {/* コピーライト */}
        <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} AI News Japan. All rights reserved.</p>
          <p>海外100媒体から毎日自動収集・日本語でお届け</p>
        </div>
      </div>
    </footer>
  );
}
