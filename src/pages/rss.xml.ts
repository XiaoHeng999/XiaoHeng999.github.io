import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { published } from "../site";
export const GET: APIRoute = async ({ site }) =>
  rss({
    site: site!,
    title: "XiaoHeng",
    description: "技术手记、随想与开源项目",
    items: (await published()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.publishedAt,
      link: "/" + id + "/",
    })),
  });
