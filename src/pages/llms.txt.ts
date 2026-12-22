/** /llms.txt: a plain-text map of the site for language models. */
import type { APIRoute } from 'astro';
import { getPosts, getProfile, getProjects, postPath, projectPath } from '../lib/content';
import { abs } from '../lib/schema';

export const GET: APIRoute = async () => {
  const profile = (await getProfile()).data;
  const projects = await getProjects();
  const posts = await getPosts();
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.description}`,
    '',
    `${profile.name} is a ${profile.jobTitle} at ${profile.employer} and has worked in tech since ${profile.since}. This site lists the projects ${profile.name} builds, tells the career story and hosts a blog.`,
    '',
    '## Pages',
    '',
    `- [About](${abs('/about/')}): career since ${profile.since}, job by job`,
    `- [Projects](${abs('/projects/')}): every project, with a filter by kind`,
    `- [Blog](${abs('/blog/')}): ${profile.blog.lead}`,
    '',
    '## Projects',
    '',
    ...projects.map((project) => `- [${project.data.title}](${abs(projectPath(project))}): ${project.data.kind}. ${project.data.summary}`),
    '',
    '## Blog posts',
    '',
    ...posts.map((post) => `- [${post.data.title}](${abs(postPath(post))}): ${post.data.description} (${post.data.lang})`),
    '',
    '## Data',
    '',
    `- [Projects as JSON](${abs('/api/projects.json')})`,
    `- [Blog posts as JSON](${abs('/api/posts.json')})`,
    `- [Profile and career as JSON](${abs('/api/profile.json')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
