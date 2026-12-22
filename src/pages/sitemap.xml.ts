import type { APIRoute } from 'astro';
import { getPosts, getProjects, isoDate, postPath, projectPath } from '../lib/content';
import { abs } from '../lib/schema';

export const GET: APIRoute = async () => {
  const projects = await getProjects();
  const posts = await getPosts();
  const urls: { path: string; modified?: string }[] = [
    { path: '/' },
    { path: '/projects/' },
    ...projects.map((project) => ({ path: projectPath(project) })),
    { path: '/about/' },
    { path: '/blog/' },
    ...posts.map((post) => ({ path: postPath(post), modified: isoDate(post.data.updated ?? post.data.date) })),
  ];
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (url) => `  <url><loc>${abs(url.path)}</loc>${url.modified ? `<lastmod>${url.modified}</lastmod>` : ''}</url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
