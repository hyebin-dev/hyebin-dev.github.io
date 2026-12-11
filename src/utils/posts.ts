import { getCollection } from "astro:content";
export const categories = {
  java: "Java", spring: "Spring", database: "Database", algorithm: "Algorithm",
  cs: "Computer Science", backend: "Backend", devops: "DevOps",
  troubleshooting: "Troubleshooting", projects: "Projects", retrospective: "Retrospective",
} as const;
export async function getPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return posts.sort((a,b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) || a.slug.localeCompare(b.slug));
}
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ko-KR", {dateStyle: "medium", timeZone: "Asia/Seoul"}).format(date);
}
