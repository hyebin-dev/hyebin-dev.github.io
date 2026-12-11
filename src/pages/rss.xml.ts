import type { APIRoute } from "astro";
import { getPosts } from "../utils/posts";
import { escapeXml as esc } from "../utils/xml";
export const GET: APIRoute = async ({site}) => {
  const base = site ?? new URL("https://hyebin-dev.github.io");
  const items = (await getPosts()).map(p=>{
    const url=esc(new URL("/posts/"+p.slug+"/",base).href);
    return "<item><title>"+esc(p.data.title)+"</title><link>"+url+"</link><guid>"+url+"</guid><description>"+esc(p.data.description)+"</description>"+(p.data.date?"<pubDate>"+p.data.date.toUTCString()+"</pubDate>":"")+"</item>";
  }).join("");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>hyebin-dev</title><link>'+esc(base.href)+'</link><description>개발 기록과 포트폴리오</description><language>ko</language>'+items+'</channel></rss>',{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
};
