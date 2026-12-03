import { guideOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-guide";

export const runtime = "edge";
export const alt = "Perplexity vs Google検索 比較";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OGImage() {
  return guideOgImage({
    title: "Perplexity vs 通常の検索エンジン",
    subtitle: "AI検索は従来のGoogle検索と何が違う？使い分け方を徹底解説",
    accent: "#22d3ee",
    tags: ["Perplexity", "Google検索", "AI検索", "2026年版"],
  });
}
