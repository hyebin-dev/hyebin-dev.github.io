import type { APIRoute } from "astro";
import { getPosts } from "../utils/posts";
import { projects } from "../data/content";
import { escapeXml as esc } from "../utils/xml";
export const GET: APIRoute = async ({site})=>{
  const base=site??new URL("https://hyebin-dev.github.io");
  const paths=["/","/projects/","/posts/","/about/","/resume/","/demos/naebang/",...projects.map(p=>"/projects/"+p.id+"/"),...(await getPosts()).map(p=>"/posts/"+p.slug+"/")];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>"<url><loc>"+esc(new URL(path,base).href)+"</loc></url>").join("")+"</urlset>",{headers:{"Content-Type":"application/xml; charset=utf-8"}});
};
