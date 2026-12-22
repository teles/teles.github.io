/**
 * WebMCP: tools an AI agent running in the browser can call on this site,
 * instead of reading the page and guessing. See https://developer.chrome.com/docs/ai/webmcp
 *
 * WebMCP is a W3C Community Group draft, available in Chrome behind an origin
 * trial. Browsers without it skip this file's work entirely.
 *
 * Every tool here answers from the same JSON the pages are built from
 * (/api/*.json), so an agent sees exactly what a visitor sees.
 */
import { currentTheme, setTheme } from './theme';

type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<string> | string;
};
type ModelContext = {
  registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => Promise<void> | void;
  waitForToolsUntil?: (ready: Promise<unknown>) => void;
};
type Project = { slug: string; title: string; kind: string; summary: string; page: string; url: string | null; tags: string[] };
type Post = { slug: string; title: string; description: string; date: string; language: string; page: string };

const modelContext: ModelContext | undefined =
  (document as unknown as { modelContext?: ModelContext }).modelContext ??
  (navigator as unknown as { modelContext?: ModelContext }).modelContext;

const cache = new Map<string, Promise<unknown>>();
function load<T>(path: string): Promise<T> {
  if (!cache.has(path)) {
    cache.set(
      path,
      fetch(path).then((response) => {
        if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
        return response.json();
      }),
    );
  }
  return cache.get(path) as Promise<T>;
}

const answer = (value: unknown) => JSON.stringify(value, null, 2);
// The browser does not check arguments against the schema, so each tool does.
const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
const owner = document.querySelector<HTMLMetaElement>('meta[name="author"]')?.content ?? 'the author';

const tools: Tool[] = [
  {
    name: 'list_projects',
    description: `List the software projects made by ${owner}: apps, developer tools, libraries and CSS experiments. Can be narrowed by kind or by keyword. Returns the name, kind, one-line summary and links of each project.`,
    inputSchema: {
      type: 'object',
      properties: {
        kind: { type: 'string', description: 'Only projects of this kind, for example "App", "Library" or "Dev tool".' },
        query: { type: 'string', description: 'Keyword to look for in names, summaries and tags.' },
      },
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const kind = text(input.kind).toLowerCase();
      const query = text(input.query).toLowerCase();
      const projects = await load<Project[]>('/api/projects.json');
      const found = projects.filter(
        (project) =>
          (!kind || project.kind.toLowerCase() === kind) &&
          (!query || [project.title, project.kind, project.summary, ...project.tags].join(' ').toLowerCase().includes(query)),
      );
      return answer(found.map(({ slug, title, kind, summary, page, url }) => ({ slug, title, kind, summary, page, url })));
    },
  },
  {
    name: 'get_project',
    description: `Get everything this site says about one project by ${owner}: description, links, repository, license, features and the full write-up in Markdown.`,
    inputSchema: {
      type: 'object',
      properties: { slug: { type: 'string', description: 'The project slug, as returned by list_projects. For example "pairmodoro".' } },
      required: ['slug'],
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const slug = text(input.slug).toLowerCase();
      const projects = await load<Project[]>('/api/projects.json');
      const known = `Known slugs: ${projects.map((item) => item.slug).join(', ')}.`;
      if (!slug) return `A project slug is required. ${known}`;
      const project = projects.find((item) => item.slug === slug || item.title.toLowerCase() === slug);
      return project ? answer(project) : `No project called "${slug}". ${known}`;
    },
  },
  {
    name: 'list_blog_posts',
    description: `List the blog posts written by ${owner}, newest first, with title, date, language and link.`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      const posts = await load<Post[]>('/api/posts.json');
      return answer(posts.map(({ slug, title, description, date, language, page }) => ({ slug, title, description, date, language, page })));
    },
  },
  {
    name: 'get_blog_post',
    description: `Get one blog post by ${owner} in full, as Markdown.`,
    inputSchema: {
      type: 'object',
      properties: { slug: { type: 'string', description: 'The post slug, as returned by list_blog_posts.' } },
      required: ['slug'],
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const slug = text(input.slug).toLowerCase();
      const posts = await load<Post[]>('/api/posts.json');
      const known = `Known slugs: ${posts.map((item) => item.slug).join(', ')}.`;
      if (!slug) return `A post slug is required. ${known}`;
      const post = posts.find((item) => item.slug === slug);
      return post ? answer(post) : `No post called "${slug}". ${known}`;
    },
  },
  {
    name: 'get_profile',
    description: `Get the professional profile of ${owner}: current role and employer, career history job by job, education, topics and links to other profiles.`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      return answer(await load('/api/profile.json'));
    },
  },
  {
    name: 'set_theme',
    description: 'Switch this site between its light and dark theme, the same as pressing the theme button in the header. The choice is remembered on this device.',
    inputSchema: {
      type: 'object',
      properties: { theme: { type: 'string', enum: ['light', 'dark'], description: 'The theme to show.' } },
      required: ['theme'],
    },
    execute(input) {
      const theme = text(input.theme).toLowerCase();
      if (theme !== 'light' && theme !== 'dark') return `Unknown theme "${theme}". Use "light" or "dark".`;
      setTheme(theme);
      return `The site is now in the ${currentTheme()} theme.`;
    },
  },
];

if (modelContext?.registerTool) {
  const registered = Promise.allSettled(tools.map(async (tool) => modelContext.registerTool(tool)));
  // Chrome 160+: tells the agent to wait until the tools above are in place.
  modelContext.waitForToolsUntil?.(registered);
}
