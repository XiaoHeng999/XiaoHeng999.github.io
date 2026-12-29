import { getCollection, type CollectionEntry } from "astro:content";

export const github = "https://github.com/XiaoHeng999";
export const sections = {
  blog: ["博客", "/", "技术手记", "做项目时的发现，和还没解决的问题。"],
  thoughts: ["随想", "/thoughts/", "随想", "记录学习和生活中一闪而过的念头。"],
  projects: [
    "开源项目",
    "/projects/",
    "开源项目",
    "项目源码、实现思路与开发记录。",
  ],
  about: ["关于", "/about/", "关于", "你好，我是 XiaoHeng。"],
} as const;
export type Section = keyof typeof sections;
export type Entry = CollectionEntry<"entries">;
export async function published() {
  const entries = await getCollection("entries", ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}
export const dateText = (date: Date) =>
  date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Shanghai",
  });
