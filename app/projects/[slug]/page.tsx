import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllProjects, getProjectBySlug } from "@/lib/mdx";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    keywords: project.tags,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-20">
        {/* Header */}
        <div
          className="py-20"
          style={{
            background:
              "linear-gradient(180deg, #0d0d18 0%, #0a0a0f 100%)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#projects"
              className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Projects
            </Link>

            {/* Tags */}
            <div className="mb-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 text-xs font-medium text-accent-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
              {project.title}
            </h1>

            <p className="mb-6 text-lg leading-relaxed text-text-muted">
              {project.summary}
            </p>

            <div className="flex items-center gap-4 text-sm text-text-muted">
              <time dateTime={project.date}>
                {new Date(project.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden="true">·</span>
              <span>{project.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* MDX Content */}
        <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="prose prose-invert prose-lg max-w-none">
            <MDXRemote source={project.content} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
