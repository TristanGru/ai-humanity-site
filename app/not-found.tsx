import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      {/* Glitch-style 404 */}
      <div className="relative mb-6 select-none" aria-hidden="true">
        <span
          className="text-8xl font-extrabold sm:text-9xl"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6, #22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 40px rgba(99,102,241,0.5))",
          }}
        >
          404
        </span>
      </div>

      <h1 className="mb-3 text-2xl font-bold text-text-primary sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mb-8 max-w-md text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Perhaps it
        got lost in the neural network.
      </p>

      <Link
        href="/"
        className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          boxShadow: "0 0 24px rgba(99,102,241,0.4)",
        }}
      >
        Return Home
      </Link>
    </main>
  );
}
