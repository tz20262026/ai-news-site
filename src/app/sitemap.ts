import type { MetadataRoute } from "next";
import { allArticles } from "@/lib/articles";

const BASE_URL = "https://ai-news-site-wheat.vercel.app";

/** Windowsファイルシステムで使用できない文字を含むタグかどうか判定する（src/app/tags/[tag]/page.tsx の generateStaticParams と同じロジック） */
function isUnsafeForStaticPath(tag: string): boolean {
  return /[*?<>|:\\]/.test(tag);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articleUrls = allArticles.map((article) => ({
    url: `${BASE_URL}/articles/${article.id}`,
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // 2026-08-25 SEO監査で発見：/tags/[tag] の540件超の静的生成ページがサイトマップから漏れていた（過去に何度も発生している再発パターン）
  const tagLastModified = new Map<string, Date>();
  allArticles.forEach((article) => {
    article.tags.forEach((tag) => {
      if (isUnsafeForStaticPath(tag)) return;
      let published: Date;
      try {
        published = new Date(article.publishedAt);
        if (Number.isNaN(published.getTime())) published = new Date();
      } catch {
        published = new Date();
      }
      const existing = tagLastModified.get(tag);
      if (!existing || published > existing) {
        tagLastModified.set(tag, published);
      }
    });
  });
  const tagUrls = Array.from(tagLastModified.entries()).map(([tag, lastModified]) => ({
    url: `${BASE_URL}/tags/${encodeURIComponent(tag)}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/tokushoho`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/ai-tools-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-work-safety-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/ai-fukugyou`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/chatgpt-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/gazou-ai-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/claude-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-writing-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/gemini-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/copilot-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/perplexity-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/chatgpt-prompt-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-video-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/notebooklm-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/grok-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/nordvpn-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/saily-esim-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/suikavpn-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-music-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-coding-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-presentation-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-translation-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/midjourney-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-agent-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-image-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-image-comparison`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/chatgpt-business-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-tools-comparison`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-nocode-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-beginner-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-business-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-search-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-image-generation-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/canva-ai-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/claude-ai-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/notion-ai-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/stable-diffusion-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-side-job`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-job-loss-guide`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-blog-automation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-07-14 新規追加：AI文字起こし・議事録ツール比較ガイド
    {
      url: `${BASE_URL}/ai-transcription-guide`,
      lastModified: new Date("2026-07-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-07-19 新規追加：生成AI資格・AI検定 比較ガイド
    {
      url: `${BASE_URL}/ai-shikaku-guide`,
      lastModified: new Date("2026-07-19"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-07-23 新規追加：Sora 2 使い方完全ガイド
    {
      url: `${BASE_URL}/sora-guide`,
      lastModified: new Date("2026-07-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-07-23 新規追加：ChatGPT Atlas 使い方完全ガイド
    {
      url: `${BASE_URL}/chatgpt-atlas-guide`,
      lastModified: new Date("2026-07-23"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-07-14 追加：公開済みなのにサイトマップから漏れていたページ
    {
      url: `${BASE_URL}/partners`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // 2026-10-06 新規追加：全記事一覧ページ（llms.txt に死んだリンクとして存在していたのを新設して解消）
    {
      url: `${BASE_URL}/articles`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/tags`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    // 2026-07-28 新規追加：AI用語1日1語 無料埋め込みウィジェット
    {
      url: `${BASE_URL}/widget`,
      lastModified: new Date("2026-07-28"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // 2026-08-13 新規追加：Nano Banana Pro（Gemini 3 Pro Image）使い方ガイド
    {
      url: `${BASE_URL}/nano-banana-guide`,
      lastModified: new Date("2026-08-13"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-08-14 新規追加：AIツール診断（インタラクティブ診断コンテンツ）
    {
      url: `${BASE_URL}/ai-tool-diagnosis`,
      lastModified: new Date("2026-08-14"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-08-17 修正：2026-07-20公開済みだがサイトマップから漏れていたページを追加
    {
      url: `${BASE_URL}/ai-english-guide`,
      lastModified: new Date("2026-07-20"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ai-excel-guide`,
      lastModified: new Date("2026-07-20"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-08-18 SEO監査で発見：公開済みなのにサイトマップから漏れていたページ
    {
      url: `${BASE_URL}/rss`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    // 2026-09-04 新規追加：AI旅行の通信手段としてのSaily eSIM活用ガイド
    {
      url: `${BASE_URL}/saily-esim-ai-tabi`,
      lastModified: new Date("2026-09-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-09-04 新規追加：公共Wi-FiでAIツールを安全に使うNordVPN活用ガイド
    {
      url: `${BASE_URL}/nordvpn-wifi-anzen`,
      lastModified: new Date("2026-09-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-09-07 新規追加：AIブログ運用向けWordPress専用サーバー XServer for WordPress ガイド
    {
      url: `${BASE_URL}/xserver-wordpress-guide`,
      lastModified: new Date("2026-09-07"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/expressvpn-travel-guide`,
      lastModified: new Date("2026-09-28"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // 2026-12-01 新規追加：AIツール比較コンテンツ3本（ChatGPT Plus/Claude Pro/Gemini Advanced比較・Notion AI vs ChatGPT・Perplexity vs Google検索）
    {
      url: `${BASE_URL}/chatgpt-plus-claude-pro-gemini-advanced-hikaku`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/notion-ai-vs-chatgpt`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/perplexity-vs-google-kensaku`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...tagUrls,
    ...articleUrls,
  ];
}
