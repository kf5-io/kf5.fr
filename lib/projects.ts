import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

export interface ProjectData {
  slug: string;
  frontmatter: {
    title: string;
    description: string;
    date: string;
    order: number;
    tags: string[];
    tools: string[];
    image: string;
    logo?: string;
    icon: string;
    project: string;
    accentColor: string;
    backgroundColor: string;
    paperColor: string;
  };
  content: string;
}

export function getProjectSlugs() {
  if (!fs.existsSync(projectsDirectory)) {
    return [];
  }
  return fs.readdirSync(projectsDirectory).filter((file) => file.endsWith('.mdx'));
}

export function getProjectBySlug(slug: string): ProjectData {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(projectsDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    frontmatter: data as ProjectData['frontmatter'],
    content,
  };
}

export function getAllProjects(): ProjectData[] {
  const slugs = getProjectSlugs();
  const projects = slugs
    .map((slug) => getProjectBySlug(slug))
    // Ordre choisi à la main dans chaque fichier (order)
    .sort((a, b) => a.frontmatter.order - b.frontmatter.order);
  return projects;
}
