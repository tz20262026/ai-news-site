import { guideOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-guide";

export const runtime = "edge";
export const alt = "ChatGPT Plus vs Claude Pro vs Gemini Advanced 徹底比較";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OGImage() {
  return guideOgImage({
    title: "ChatGPT Plus vs Claude Pro vs Gemini Advanced",
    subtitle: "有料AIプラン徹底比較。料金・コンテキスト長・向いている人を一覧で",
    accent: "#38bdf8",
    tags: ["ChatGPT Plus", "Claude Pro", "Gemini Advanced", "料金比較"],
  });
}
