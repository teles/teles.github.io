import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Role = CollectionEntry<'career'>;
export type Post = CollectionEntry<'blog'>;

export async function getProfile() {
  const entry = await getEntry('site', 'profile');
  if (!entry) throw new Error('src/content/site/profile.md is missing');
  return entry;
}

/** Published projects, in shelf order. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** Jobs, newest first. */
export async function getRoles(): Promise<Role[]> {
  const all = await getCollection('career');
  return all.sort(
    (a, b) =>
      b.data.start.localeCompare(a.data.start) ||
      (b.data.end ?? '9999-12').localeCompare(a.data.end ?? '9999-12'),
  );
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-11" -> "Nov 2025" */
export function monthYear(yearMonth: string) {
  const [year, month] = yearMonth.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "Nov 2025 – now" */
export function roleSpan(role: Role) {
  return `${monthYear(role.data.start)} – ${role.data.end ? monthYear(role.data.end) : 'now'}`;
}

/** "2025 – now" */
export function roleYears(role: Role) {
  return `${role.data.start.slice(0, 4)} – ${role.data.end ? role.data.end.slice(0, 4) : 'now'}`;
}

/** "May 20, 2024" */
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

/** "2024-05-20" */
export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function wordCount(markdown = '') {
  return markdown.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
}

/** Minutes, at 200 words a minute, counting code as half speed. */
export function readingTime(markdown = '') {
  const code = (markdown.match(/```[\s\S]*?```/g) ?? []).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round((wordCount(markdown) + code / 2) / 200));
}

export const projectPath = (project: Project) => `/projects/${project.id}/`;
export const postPath = (post: Post) => `/blog/${post.id}/`;
