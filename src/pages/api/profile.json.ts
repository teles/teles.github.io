/** Who the site is about, as JSON. Read by the WebMCP tools and open to anyone else. */
import type { APIRoute } from 'astro';
import { getProfile, getRoles } from '../../lib/content';
import { abs } from '../../lib/schema';

export const GET: APIRoute = async () => {
  const entry = await getProfile();
  const profile = entry.data;
  const roles = await getRoles();
  return Response.json({
    name: profile.name,
    jobTitle: profile.jobTitle,
    employer: profile.employer,
    inTechSince: profile.since,
    summary: entry.body?.trim() ?? profile.description,
    page: abs('/about/'),
    links: profile.social,
    career: roles.map((role) => ({
      company: role.data.company,
      role: role.data.role,
      start: role.data.start,
      end: role.data.end ?? null,
      current: !role.data.end,
      highlights: (role.body ?? '')
        .split('\n')
        .filter((line) => line.startsWith('- '))
        .map((line) => line.slice(2).replace(/\*\*/g, '')),
    })),
    education: profile.education,
    topics: profile.knowsAbout,
  });
};
