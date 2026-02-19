import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const contentRoot = path.join(process.cwd(), "content");

export interface ProjectFrontmatter {
  title: string;
  date: string;
  tags: string[];
  thumbnail?: string;
  summary: string;
}

export interface ReflectionFrontmatter {
  title: string;
  date: string;
  tags: string[];
  readTime?: number;
}

export interface Project extends ProjectFrontmatter {
  slug: string;
  content: string;
  readTime: number;
}

export interface Reflection extends ReflectionFrontmatter {
  slug: string;
  content: string;
  readTime: number;
  preview: string;
}

function getMdxFiles(dir: string): string[] {
  const fullDir = path.join(contentRoot, dir);
  if (!fs.existsSync(fullDir)) return [];
  return fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

export function getAllProjects(): Project[] {
  const files = getMdxFiles("projects");
  return files
    .map((filename) => {
      const slug = filename.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(contentRoot, "projects", filename);
      const raw = fs.readFileSync(fullPath, "utf-8");
      const { data, content } = matter(raw);
      const stats = readingTime(content);
      return {
        slug,
        content,
        readTime: Math.ceil(stats.minutes),
        ...(data as ProjectFrontmatter),
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getProjectBySlug(slug: string): Project | null {
  const fullPath = path.join(contentRoot, "projects", `${slug}.mdx`);
  const altPath = path.join(contentRoot, "projects", `${slug}.md`);
  const filePath = fs.existsSync(fullPath)
    ? fullPath
    : fs.existsSync(altPath)
      ? altPath
      : null;
  if (!filePath) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);
  return {
    slug,
    content,
    readTime: Math.ceil(stats.minutes),
    ...(data as ProjectFrontmatter),
  };
}

export function getAllReflections(): Reflection[] {
  const files = getMdxFiles("reflections");
  return files
    .map((filename) => {
      const slug = filename.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(contentRoot, "reflections", filename);
      const raw = fs.readFileSync(fullPath, "utf-8");
      const { data, content } = matter(raw);
      const stats = readingTime(content);
      const preview = content.split("\n").filter(Boolean)[0]?.slice(0, 200) || "";
      return {
        slug,
        content,
        readTime: Math.ceil(stats.minutes),
        preview,
        ...(data as ReflectionFrontmatter),
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getReflectionBySlug(slug: string): Reflection | null {
  const fullPath = path.join(contentRoot, "reflections", `${slug}.mdx`);
  const altPath = path.join(contentRoot, "reflections", `${slug}.md`);
  const filePath = fs.existsSync(fullPath)
    ? fullPath
    : fs.existsSync(altPath)
      ? altPath
      : null;
  if (!filePath) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);
  const preview = content.split("\n").filter(Boolean)[0]?.slice(0, 200) || "";
  return {
    slug,
    content,
    readTime: Math.ceil(stats.minutes),
    preview,
    ...(data as ReflectionFrontmatter),
  };
}
