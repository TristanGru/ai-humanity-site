import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllReflections, getReflectionBySlug } from "@/lib/mdx";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const reflections = getAllReflections();
  return reflections.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const reflection = getReflectionBySlug(slug);
  if (!reflection) return { title: "Reflection Not Found" };
  return {
    title: reflection.title,
    description: reflection.preview,
    keywords: reflection.tags,
  };
}

export default async function ReflectionPage({ params }: Props) {
  const { slug } = await params;
  const reflection = getReflectionBySlug(slug);
  if (!reflection) notFound();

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
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#reflections"
              className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Reflections
            </Link>

            {/* Tags */}
            <div className="mb-5 flex flex-wrap gap-2">
              {reflection.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.12] bg-white/5 px-3 py-1 text-xs font-medium text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
              {reflection.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-text-muted">
              <time dateTime={reflection.date}>
                {new Date(reflection.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden="true">·</span>
              <span>{reflection.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* MDX Content */}
        <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="prose prose-invert prose-lg max-w-none">
            <MDXRemote source={reflection.content} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
