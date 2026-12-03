import { guideOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-guide";

export const runtime = "edge";
export const alt = "Notion AI vs ChatGPT 比較";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OGImage() {
  return guideOgImage({
    title: "Notion AI vs ChatGPT",
    subtitle: "メモ・タスク管理にはどっちを使うべき？用途別に徹底比較",
    accent: "#6366f1",
    tags: ["Notion AI", "ChatGPT", "タスク管理", "2026年版"],
  });
}
