/** Every blog post as JSON. Read by the WebMCP tools and open to anyone else. */
import type { APIRoute } from 'astro';
import { getPosts, isoDate, postPath, readingTime } from '../../lib/content';
import { abs } from '../../lib/schema';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const body = posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    description: post.data.description,
    date: isoDate(post.data.date),
    language: post.data.lang,
    readingMinutes: readingTime(post.body),
    tags: post.data.tags,
    page: abs(postPath(post)),
    project: post.data.project?.id ?? null,
    markdown: post.body?.trim() ?? '',
  }));
  return Response.json(body);
};
