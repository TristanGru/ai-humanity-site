import FadeIn from "@/components/motion/FadeIn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <FadeIn>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-primary">
            {eyebrow}
          </p>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.2}>
          <p className="mt-4 max-w-2xl text-lg text-text-muted">
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
