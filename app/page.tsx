import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ProjectCard from "@/components/ui/ProjectCard";
import ReflectionCard from "@/components/ui/ReflectionCard";
import ContactForm from "@/components/ui/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import HeroWrapper from "@/components/ui/HeroWrapper";
import { getAllProjects, getAllReflections } from "@/lib/mdx";
import resourcesData from "@/content/resources.json";

interface ResourceItem {
  title: string;
  author: string;
  url: string;
  description: string;
}

interface ResourceCategory {
  category: string;
  items: ResourceItem[];
}

export default async function Home() {
  const projects = getAllProjects();
  const reflections = getAllReflections();
  const resources = resourcesData as ResourceCategory[];

  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* ─── HERO ──────────────────────────────────────────────── */}
        <section
          id="home"
          className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden"
          aria-label="Hero section"
        >
          {/* 3D background */}
          <HeroWrapper particleCount={3000} />

          {/* Hero content overlay */}
          <div className="relative z-10 px-4 text-center sm:px-6">
            <FadeIn>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
                University of Virginia · Spring 2026
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                <span className="gradient-text">AI &amp; Humanity</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-text-muted sm:text-xl">
                Exploring the intersection of artificial intelligence and the
                human experience — ethics, labor, consciousness, and society.
              </p>
            </FadeIn>
            <FadeIn delay={0.45}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#projects"
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    boxShadow: "0 0 24px rgba(99,102,241,0.4)",
                  }}
                >
                  View Projects
                </a>
                <a
                  href="#about"
                  className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-white/40 hover:bg-white/5"
                >
                  About Me
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
            <span className="text-xs text-text-muted">Scroll</span>
            <div className="animate-bounce">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="text-text-muted"
              >
                <path
                  d="M5 8l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Bottom fade */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 z-10"
            style={{
              background: "linear-gradient(to bottom, transparent, #0a0a0f)",
            }}
          />
        </section>

        {/* ─── ABOUT ─────────────────────────────────────────────── */}
        <section
          id="about"
          className="py-24 sm:py-32"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Left: avatar */}
              <FadeIn direction="right">
                <div className="flex justify-center lg:justify-start">
                  <div
                    className="relative h-72 w-72 overflow-hidden rounded-3xl sm:h-80 sm:w-80"
                    style={{
                      background:
                        "linear-gradient(135deg, #1e1b4b, #312e81, #1e3a5f)",
                      boxShadow: "0 0 60px rgba(99,102,241,0.25)",
                    }}
                  >
                    {/* Decorative neural pattern */}
                    <svg
                      className="absolute inset-0 h-full w-full opacity-20"
                      viewBox="0 0 320 320"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="160" cy="160" r="60" stroke="#6366f1" strokeWidth="1" />
                      <circle cx="160" cy="160" r="100" stroke="#8b5cf6" strokeWidth="0.5" />
                      <circle cx="160" cy="160" r="140" stroke="#22d3ee" strokeWidth="0.5" />
                      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                        const rad = (angle * Math.PI) / 180;
                        const x = 160 + 60 * Math.cos(rad);
                        const y = 160 + 60 * Math.sin(rad);
                        const x2 = 160 + 100 * Math.cos(rad + 0.5);
                        const y2 = 160 + 100 * Math.sin(rad + 0.5);
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="4" fill="#6366f1" />
                            <circle cx={x2} cy={y2} r="3" fill="#8b5cf6" />
                            <line x1={x} y1={y} x2={x2} y2={y2} stroke="#6366f1" strokeWidth="0.5" />
                          </g>
                        );
                      })}
                    </svg>
                    {/* Placeholder avatar center text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="gradient-text text-7xl font-extrabold">
                        A
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Right: bio */}
              <div>
                <FadeIn>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-primary">
                    About Me
                  </p>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <h2
                    id="about-heading"
                    className="mb-5 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl"
                  >
                    At the Intersection of Technology &amp; Society
                  </h2>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p className="mb-5 text-lg leading-relaxed text-text-muted">
                    I&apos;m a student at the University of Virginia exploring what it
                    means to live, work, and make decisions in an age shaped by
                    artificial intelligence. This portfolio documents my journey
                    through the AI &amp; Humanity course — from foundational
                    philosophy to cutting-edge policy debates.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <p className="mb-8 text-lg leading-relaxed text-text-muted">
                    My interests span AI ethics, labor economics, algorithmic
                    accountability, and the cultural implications of intelligent
                    systems. I believe these questions are too important to be
                    left to technologists alone.
                  </p>
                </FadeIn>

                {/* Course info card */}
                <FadeIn delay={0.4}>
                  <div className="glass rounded-2xl p-5">
                    <dl className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-text-muted">Course</dt>
                        <dd className="mt-0.5 font-semibold text-text-primary">AI &amp; Humanity</dd>
                      </div>
                      <div>
                        <dt className="text-text-muted">Semester</dt>
                        <dd className="mt-0.5 font-semibold text-text-primary">Spring 2026</dd>
                      </div>
                      <div>
                        <dt className="text-text-muted">Institution</dt>
                        <dd className="mt-0.5 font-semibold text-text-primary">University of Virginia</dd>
                      </div>
                      <div>
                        <dt className="text-text-muted">Focus</dt>
                        <dd className="mt-0.5 font-semibold text-text-primary">Ethics &amp; Society</dd>
                      </div>
                    </dl>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ─── PROJECTS ──────────────────────────────────────────── */}
        <section
          id="projects"
          className="py-24 sm:py-32"
          aria-labelledby="projects-heading"
          style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d18 100%)" }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Research & Analysis"
              title="Projects"
              subtitle="Deep dives into the technologies, ethics, and societal impacts at the heart of the AI revolution."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ─── REFLECTIONS ────────────────────────────────────────── */}
        <section
          id="reflections"
          className="py-24 sm:py-32"
          aria-labelledby="reflections-heading"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Weekly Journal"
              title="Reflections"
              subtitle="Personal essays exploring each week's readings, debates, and evolving perspectives."
            />

            <div className="flex flex-col gap-4">
              {reflections.map((reflection, i) => (
                <ReflectionCard
                  key={reflection.slug}
                  reflection={reflection}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ─── RESOURCES ─────────────────────────────────────────── */}
        <section
          id="resources"
          className="py-24 sm:py-32"
          aria-labelledby="resources-heading"
          style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d18 100%)" }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Reading List"
              title="Resources"
              subtitle="A curated collection of papers, books, documentaries, and tools for understanding AI &amp; humanity."
            />

            <div className="grid gap-10 lg:grid-cols-2">
              {resources.map((category, ci) => (
                <FadeIn key={category.category} delay={ci * 0.1}>
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-text-primary">
                      {category.category}
                    </h3>
                    <ul className="space-y-3" role="list">
                      {category.items.map((item) => (
                        <li key={item.title}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start gap-3 rounded-xl border border-white/[0.06] bg-bg-surface p-4 transition-all duration-200 hover:border-accent-primary/30 hover:bg-bg-surface/80"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                              className="mt-0.5 flex-shrink-0 text-accent-primary"
                              aria-hidden="true"
                            >
                              <path
                                d="M2 2h5.5v1.5H3.5v9h9V8H14v5.5H2V2z"
                                fill="currentColor"
                                opacity="0.5"
                              />
                              <path
                                d="M9 2h5v5M14 2L8.5 7.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
                                {item.title}
                              </p>
                              <p className="mt-0.5 text-xs text-text-muted">
                                {item.author}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-text-muted">
                                {item.description}
                              </p>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CONTACT ───────────────────────────────────────────── */}
        <section
          id="contact"
          className="py-24 sm:py-32"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <SectionHeading
                eyebrow="Get in Touch"
                title="Contact"
                subtitle="Have thoughts on AI ethics, a course-related question, or just want to connect? I'd love to hear from you."
                centered
              />
            </div>

            <FadeIn delay={0.2}>
              <ContactForm />
            </FadeIn>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
