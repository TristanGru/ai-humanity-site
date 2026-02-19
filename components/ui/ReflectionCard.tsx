"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reflection } from "@/lib/mdx";

interface ReflectionCardProps {
  reflection: Reflection;
  index?: number;
}

export default function ReflectionCard({ reflection, index = 0 }: ReflectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/reflections/${reflection.slug}`}
        className="group flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-bg-surface p-6 transition-all duration-300 hover:border-accent-primary/40 hover:bg-bg-surface/80 focus-visible:outline-2 focus-visible:outline-accent-primary sm:flex-row sm:items-start sm:gap-6"
        aria-label={`Read reflection: ${reflection.title}`}
      >
        {/* Date column */}
        <div className="flex-shrink-0 sm:w-28">
          <time
            dateTime={reflection.date}
            className="text-sm text-text-muted"
          >
            {new Date(reflection.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="mb-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
            {reflection.title}
          </h3>
          <p className="mb-3 text-sm leading-relaxed text-text-muted line-clamp-2">
            {reflection.preview}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
            {/* Tags */}
            {reflection.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.12] bg-white/5 px-2.5 py-0.5 font-medium"
              >
                {tag}
              </span>
            ))}
            {/* Read time */}
            <span className="ml-auto flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6 3.5v2.75l1.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              {reflection.readTime} min read
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex-shrink-0 self-center opacity-0 transition-opacity group-hover:opacity-100">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="text-accent-primary">
            <path d="M4 10h12M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}
