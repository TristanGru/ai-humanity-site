"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/lib/mdx";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const tagColors: Record<string, string> = {
  ethics: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "computer vision": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  bias: "bg-red-500/15 text-red-300 border-red-500/30",
  policy: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  frameworks: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  governance: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  economics: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
  labor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  "machine learning": "bg-pink-500/15 text-pink-300 border-pink-500/30",
};

function getTagColor(tag: string) {
  return tagColors[tag.toLowerCase()] ?? "bg-slate-500/15 text-slate-300 border-slate-500/30";
}

// Auto-generate a gradient based on the project title
function getGradient(title: string) {
  const gradients = [
    "from-indigo-600 via-violet-600 to-purple-700",
    "from-violet-600 via-purple-600 to-indigo-700",
    "from-cyan-600 via-teal-600 to-emerald-700",
    "from-blue-600 via-indigo-600 to-violet-700",
    "from-purple-600 via-pink-600 to-rose-700",
  ];
  const idx = title.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const gradient = getGradient(project.title);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group relative"
      style={{ perspective: "1000px" }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-surface transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent-primary"
        aria-label={`View project: ${project.title}`}
      >
        {/* Thumbnail gradient */}
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            className="h-44 w-full object-cover"
          />
        ) : (
          <div
            className={`h-44 w-full bg-gradient-to-br ${gradient} relative overflow-hidden`}
          >
            {/* Decorative grid pattern */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className="opacity-40"
              >
                <circle cx="24" cy="24" r="8" fill="white" />
                <circle cx="8" cy="8" r="3" fill="white" opacity="0.6" />
                <circle cx="40" cy="8" r="3" fill="white" opacity="0.6" />
                <circle cx="8" cy="40" r="3" fill="white" opacity="0.6" />
                <circle cx="40" cy="40" r="3" fill="white" opacity="0.6" />
                <line x1="8" y1="8" x2="24" y2="24" stroke="white" strokeWidth="1" opacity="0.4" />
                <line x1="40" y1="8" x2="24" y2="24" stroke="white" strokeWidth="1" opacity="0.4" />
                <line x1="8" y1="40" x2="24" y2="24" stroke="white" strokeWidth="1" opacity="0.4" />
                <line x1="40" y1="40" x2="24" y2="24" stroke="white" strokeWidth="1" opacity="0.4" />
              </svg>
            </div>
          </div>
        )}

        {/* Card body */}
        <div className="p-6">
          {/* Tags */}
          <div className="mb-3 flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="mb-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
            {project.title}
          </h3>

          {/* Summary */}
          <p className="mb-4 text-sm leading-relaxed text-text-muted line-clamp-3">
            {project.summary}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-text-muted">
            <time dateTime={project.date}>
              {new Date(project.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span className="flex items-center gap-1 text-accent-primary">
              Read more
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>

        {/* Hover glow border */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-accent-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </Link>
    </motion.div>
  );
}
