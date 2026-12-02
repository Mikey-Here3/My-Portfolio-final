import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { projects } from "@/lib/projects";

const footerProjects = projects.slice(0, 6);

const footerThemes: Record<string, string> = {
  study: "from-[#dce8f8] to-[#b9c9e6]",
  kaam: "from-[#e7ddff] to-[#c8b9f2]",
  wessmaa: "from-[#d8e9e2] to-[#a8c8ba]",
  karobarix: "from-[#fde8dc] to-[#f4b998]",
  axis: "from-[#dce3f5] to-[#9fb3e6]",
  mir: "from-[#e5e0d5] to-[#c8bba5]",
};

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Mikey-Here3",
    symbol: "GH",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ashan-mir/",
    symbol: "in",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923190799711",
    symbol: "WA",
  },
];

export default function FooterSection() {
  return (
    <footer className="mx-auto w-full max-w-[1600px] overflow-hidden border-t border-[var(--border)] px-[var(--page-gutter)] pt-12 md:pt-16">
      {/* Work preview */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-[var(--electric-blue)]" />
              <p className="text-xs font-medium tracking-[0.16em] text-[var(--muted)]">
                A GLIMPSE OF MY WORK
              </p>
            </div>

            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-[var(--navy)] md:text-3xl">
              Built with curiosity.
            </h2>
          </div>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 pb-1 text-xs font-medium text-[var(--navy)] transition-colors hover:text-[var(--electric-blue)]"
          >
            Explore projects
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {footerProjects.map((project) => {
            const Icon = project.icon;
            const gradient = footerThemes[project.theme] ?? "from-[#e5e1d8] to-[#c9c1b4]";

            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group relative aspect-[1.15/1] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--navy)]/[0.03] sm:aspect-[1.05/1]"
              >
                {/* Project thumbnail */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-700 group-hover:scale-110`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.name} project preview`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon className="size-10 text-[var(--navy)]/20" />
                    </div>
                  )}
                </div>

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/90 via-[var(--navy)]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Number */}
                <span className="absolute left-3 top-3 z-10 rounded-full border border-white/25 bg-[var(--navy)]/30 px-2 py-1 text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
                  {project.number}
                </span>

                {/* Project info */}
                <div className="absolute inset-x-3 bottom-3 z-10">
                  <p className="truncate text-xs font-semibold leading-4 text-white sm:text-sm">
                    {project.name}
                  </p>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="truncate text-[10px] text-white/75">
                      {project.category}
                    </p>

                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[var(--navy)]">
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center">
          <Sparkles
            size={13}
            className="text-[var(--electric-blue)]"
          />

          <p className="text-xs leading-6 text-[var(--muted)]">
            A collection of ideas, experiments, and digital experiences.
          </p>
        </div>
      </div>

      {/* Main footer panel */}
      <div className="relative mt-16 overflow-hidden rounded-t-[2rem] bg-[var(--navy)] px-6 pb-7 pt-8 text-white md:mt-20 md:px-10 md:pt-10 lg:px-14">
        {/* Decorative background rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 size-[360px] rounded-full border border-white/[0.05] md:size-[500px]"
        >
          <div className="absolute inset-10 rounded-full border border-white/[0.05]" />
          <div className="absolute inset-20 rounded-full border border-white/[0.05]" />
          <div className="absolute inset-32 rounded-full border border-white/[0.05]" />
        </div>

        {/* Footer signature — fully inside panel */}
        <div className="relative z-10 mb-10 flex items-center justify-between border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.03] text-sm font-semibold tracking-tight text-white">
              AM
            </span>

            <div>
              <p className="text-sm font-semibold">Ashan Mir</p>
              <p className="mt-0.5 text-[10px] tracking-[0.12em] text-white/45">
                SOFTWARE ENGINEER
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 sm:flex">
            <span className="size-1.5 rounded-full bg-[var(--electric-blue)]" />
            <span className="text-[10px] tracking-wide text-white/60">
              Always building
            </span>
          </div>
        </div>

        {/* Footer columns */}
        <div className="relative z-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Identity and quote */}
          <div>
            <p className="max-w-[300px] text-xl font-medium leading-snug tracking-[-0.04em] text-white md:text-2xl">
              “Great software begins with curiosity.”
            </p>

            <p className="mt-4 max-w-[300px] text-sm leading-7 text-white/55">
              I build digital experiences through thoughtful engineering,
              creative problem-solving, and a commitment to continuous growth.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 transition-all duration-300 hover:border-[var(--electric-blue)] hover:text-white"
                >
                  <span className="text-[10px] font-semibold text-[var(--electric-blue)]">
                    {social.symbol}
                  </span>

                  {social.label}

                  <ArrowUpRight
                    size={12}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-xs font-medium tracking-[0.15em] text-white/40">
              EXPLORE
            </p>

            <nav className="mt-5 flex flex-col items-start gap-3">
              {navigationLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>

            <div className="mt-8 flex items-center gap-2 text-[10px] tracking-[0.12em] text-white/35">
              <Code2 size={13} />
              <span>CODE · CREATE · LEARN</span>
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-xs font-medium tracking-[0.15em] text-white/40">
              HAVE SOMETHING IN MIND?
            </p>

            <h3 className="mt-5 max-w-[280px] text-2xl font-semibold leading-tight tracking-[-0.05em]">
              Let&apos;s make your next idea real.
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/55">
              Have a project, an idea, or an opportunity? Let&apos;s talk.
            </p>

            <div className="mt-5 flex flex-col items-start gap-3">
              <a
                href="mailto:ashan.work.business@gmail.com"
                className="group inline-flex items-center gap-3 text-sm font-medium text-white transition-colors hover:text-[var(--electric-blue)]"
              >
                <Mail size={16} />
                ashan.work.business@gmail.com
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="https://wa.me/923190799711"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm font-medium text-white/80 transition-colors hover:text-[var(--electric-blue)]"
              >
                <MessageCircle size={16} />
                WhatsApp: 03190799711
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>

            <a
              href="#top"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white/70 transition-all duration-300 hover:border-[var(--electric-blue)] hover:text-white"
            >
              Back to top
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="relative z-10 mt-12 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] leading-5 text-white/40">
© 2026 Ashan Mir. All rights reserved.          </p>

          <p className="text-[10px] leading-5 text-white/40">
            Designed with curiosity. Built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}
