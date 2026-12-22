/**
 * schema.org structured data (JSON-LD). Each page prints one @graph with the
 * site, the person and the page itself, plus whatever the page is about.
 * Only facts that are also on the page go in here.
 */
import { SITE } from '../site.config';
import { isoDate, postPath, projectPath, wordCount, type Post, type Project, type Role } from './content';

type Node = Record<string, unknown>;
type Profile = {
  name: string;
  fullName?: string;
  jobTitle: string;
  description: string;
  social: { label: string; url: string }[];
  education: { school: string }[];
  knowsAbout: string[];
};

export const abs = (path: string) => new URL(path, SITE.url).href;

export const ids = {
  person: abs('/#person'),
  website: abs('/#website'),
  blog: abs('/blog/#blog'),
  page: (path: string) => `${abs(path)}#webpage`,
  breadcrumb: (path: string) => `${abs(path)}#breadcrumb`,
  project: (project: Project) => `${abs(projectPath(project))}#project`,
  post: (post: Post) => `${abs(postPath(post))}#post`,
};

/** Drops empty values so the output has no nulls or empty arrays. */
function clean<T extends Node>(node: T): T {
  for (const key of Object.keys(node)) {
    const value = node[key];
    if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
      delete node[key];
    }
  }
  return node;
}

const organization = (role: Role): Node => clean({ '@type': 'Organization', name: role.data.company, url: role.data.url });

export function websiteNode(profile: Profile): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: abs('/'),
    name: profile.name,
    description: profile.description,
    inLanguage: SITE.lang,
    publisher: { '@id': ids.person },
  };
}

export function personNode(profile: Profile, roles: Role[], image: string): Node {
  const current = roles.filter((role) => !role.data.end);
  const past = roles.filter((role) => role.data.end);
  const pastNames = [...new Set(past.map((role) => role.data.company))];
  return clean({
    '@type': 'Person',
    '@id': ids.person,
    name: profile.fullName ?? profile.name,
    alternateName: profile.fullName ? profile.name : undefined,
    url: abs('/'),
    image,
    description: profile.description,
    jobTitle: profile.jobTitle,
    worksFor: current.map(organization),
    alumniOf: [
      ...pastNames.map((name) => organization(past.find((role) => role.data.company === name)!)),
      ...profile.education.map((item) => ({ '@type': 'CollegeOrUniversity', name: item.school })),
    ],
    knowsAbout: profile.knowsAbout,
    sameAs: profile.social.map((item) => item.url),
  });
}

export function pageNode(options: {
  type?: string;
  path: string;
  title: string;
  description: string;
  lang: string;
  mainEntity?: string;
  hasBreadcrumb?: boolean;
  published?: Date;
  modified?: Date;
}): Node {
  return clean({
    '@type': options.type ?? 'WebPage',
    '@id': ids.page(options.path),
    url: abs(options.path),
    name: options.title,
    description: options.description,
    inLanguage: options.lang,
    isPartOf: { '@id': ids.website },
    about: options.mainEntity ? undefined : { '@id': ids.person },
    mainEntity: options.mainEntity ? { '@id': options.mainEntity } : undefined,
    breadcrumb: options.hasBreadcrumb ? { '@id': ids.breadcrumb(options.path) } : undefined,
    datePublished: options.published ? isoDate(options.published) : undefined,
    dateModified: options.modified ? isoDate(options.modified) : undefined,
  });
}

export function breadcrumbNode(path: string, trail: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(path),
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function projectListNode(name: string, projects: Project[]): Node {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.data.title,
      url: abs(projectPath(project)),
    })),
  };
}

const spdx = (license?: string) => (license ? `https://spdx.org/licenses/${license}.html` : undefined);

export function projectNode(project: Project, image?: string): Node {
  const data = project.data;
  const page = abs(projectPath(project));
  const common = {
    '@id': ids.project(project),
    name: data.title,
    description: data.description ?? data.summary,
    url: data.url ?? page,
    mainEntityOfPage: { '@id': ids.page(projectPath(project)) },
    image,
    author: { '@id': ids.person },
    keywords: data.tags.join(', '),
    license: spdx(data.license),
  };
  if (data.schema.type === 'SoftwareSourceCode') {
    return clean({
      '@type': 'SoftwareSourceCode',
      ...common,
      codeRepository: data.repo,
      programmingLanguage: data.language,
    });
  }
  if (data.schema.type === 'CreativeWork') {
    return clean({ '@type': 'CreativeWork', ...common, sameAs: data.repo && data.repo !== data.url ? [data.repo] : [] });
  }
  return clean({
    '@type': data.schema.type,
    ...common,
    applicationCategory: data.schema.category,
    operatingSystem: 'Any',
    browserRequirements: data.schema.type === 'WebApplication' ? 'Requires JavaScript' : undefined,
    isAccessibleForFree: data.schema.free ? true : undefined,
    offers: data.schema.free ? { '@type': 'Offer', price: 0, priceCurrency: 'USD' } : undefined,
    sameAs: data.repo ? [data.repo] : [],
  });
}

export function blogNode(profile: { blog: { title: string; lead: string } }, posts: Post[]): Node {
  return {
    '@type': 'Blog',
    '@id': ids.blog,
    url: abs('/blog/'),
    name: profile.blog.title,
    description: profile.blog.lead,
    publisher: { '@id': ids.person },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      '@id': ids.post(post),
      headline: post.data.title,
      url: abs(postPath(post)),
      datePublished: isoDate(post.data.date),
      inLanguage: post.data.lang,
    })),
  };
}

export function postNode(post: Post, blogName: string, project?: Project): Node {
  const data = post.data;
  return clean({
    '@type': 'BlogPosting',
    '@id': ids.post(post),
    headline: data.title,
    description: data.description,
    url: abs(postPath(post)),
    mainEntityOfPage: { '@id': ids.page(postPath(post)) },
    datePublished: isoDate(data.date),
    dateModified: isoDate(data.updated ?? data.date),
    inLanguage: data.lang,
    wordCount: wordCount(post.body),
    keywords: data.tags.join(', '),
    image: abs(SITE.ogImage),
    author: { '@id': ids.person },
    publisher: { '@id': ids.person },
    isPartOf: { '@type': 'Blog', '@id': ids.blog, name: blogName, url: abs('/blog/') },
    about: project
      ? { '@type': project.data.schema.type, '@id': ids.project(project), name: project.data.title, url: abs(projectPath(project)) }
      : undefined,
    sameAs: data.devto ? [data.devto] : [],
  });
}

/** Serialises a graph for a <script type="application/ld+json"> tag. */
export function jsonLd(graph: Node[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
