/** Every project as JSON. Read by the WebMCP tools and open to anyone else. */
import type { APIRoute } from 'astro';
import { getProjects, projectPath } from '../../lib/content';
import { abs } from '../../lib/schema';

export const GET: APIRoute = async () => {
  const projects = await getProjects();
  const body = projects.map((project) => ({
    slug: project.id,
    title: project.data.title,
    kind: project.data.kind,
    summary: project.data.summary,
    description: project.data.description ?? project.data.summary,
    page: abs(projectPath(project)),
    url: project.data.url ?? null,
    repository: project.data.repo ?? null,
    links: project.data.links,
    tags: project.data.tags,
    license: project.data.license ?? null,
    language: project.data.language ?? null,
    facts: project.data.facts,
    features: project.data.features.map(({ title, text }) => ({ title, text })),
    markdown: project.body?.trim() ?? '',
  }));
  return Response.json(body);
};
