import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Blocks,
  Braces,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  LayoutGrid,
  Layers,
  Mail,
  MapPin,
  Phone,
  Terminal,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_PREMIUM } from './motionConfig';

const TECH_STRIP = [
  { name: 'Flutter', icon: Layers },
  { name: 'Dart', icon: Code2 },
  { name: 'Python', icon: Terminal },
  { name: 'FastAPI', icon: Zap },
  { name: 'JavaScript', icon: Braces },
  { name: 'REST API', icon: Globe },
  { name: 'Blockchain', icon: Blocks },
  { name: 'Linux', icon: Cpu },
  { name: 'Git', icon: GitBranch },
  { name: 'UI / UX', icon: LayoutGrid },
];

export function HeroAbout() {
  return (
    <section className="pt-4 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        {/* Template 1 Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#1b1d22] shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
        >
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left Copy & Metrics */}
            <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7 lg:py-16 lg:pl-14">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE_PREMIUM }}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8fb9a8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8fb9a8]" />
                  Software Developer · M.Sc. Computer Science
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: EASE_PREMIUM }}
                  className="mt-4 font-serif text-5xl leading-[0.98] tracking-[-0.025em] text-[#f4f4f2] sm:text-6xl md:text-[4.25rem]"
                >
                  {PROFILE.name}
                  <span className="mt-2 block text-2xl text-[#8e939e] sm:text-3xl md:text-[2.1rem]">
                    Software Developer & Cyber Security Enthusiast.
                  </span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
                  className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-white/[0.08] py-2.5 font-mono text-[11px] text-[#b4b8c0]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#8fb9a8]" />
                    {PROFILE.location}
                  </span>
                  <span className="text-white/20">·</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f2]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#8fb9a8]" />
                    {PROFILE.email}
                  </a>
                  <span className="text-white/20">·</span>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f2]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#8fb9a8]" />
                    {PROFILE.phone}
                  </a>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.2, ease: EASE_PREMIUM }}
                  className="mt-5 max-w-lg text-[15px] leading-[1.65] text-[#a1a5ad]"
                >
                  Specializing in Flutter, full-lifecycle application engineering, and UI/UX
                  design—currently building an independent software startup, complemented by
                  practical experience in IT support and network troubleshooting.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: EASE_PREMIUM }}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <a
                    href="#work"
                    className="rounded-lg bg-[#f4f4f2] px-5 py-2.5 text-xs font-medium text-[#141518] shadow-sm transition-all duration-200 hover:bg-white"
                  >
                    View projects
                  </a>
                  <a
                    href="#contact"
                    className="rounded-lg border border-white/12 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[#f4f4f2] transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    Get in touch
                  </a>
                  <a
                    href="/Afsin_Hassan_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#8fb9a8] transition-colors hover:text-[#b6d5c8]"
                  >
                    Resume PDF
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </motion.div>
              </div>

              {/* 3 Metrics (Template 1) */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: EASE_PREMIUM }}
                className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-7"
              >
                <div>
                  <div className="font-serif text-3xl tracking-tight text-[#f4f4f2] sm:text-4xl">
                    7+
                  </div>
                  <div className="mt-1 text-xs text-[#8a8e96]">Multi-tenant branches</div>
                </div>
                <div>
                  <div className="font-serif text-3xl tracking-tight text-[#f4f4f2] sm:text-4xl">
                    55%
                  </div>
                  <div className="mt-1 text-xs text-[#8a8e96]">Faster admin workflows</div>
                </div>
                <div>
                  <div className="font-serif text-3xl tracking-tight text-[#f4f4f2] sm:text-4xl">
                    16 mos
                  </div>
                  <div className="mt-1 text-xs text-[#8a8e96]">Flutter (10) &amp; IT (6)</div>
                </div>
              </motion.div>
            </div>

            {/* Right Portrait + Floating Glass Availability Card */}
            <div className="relative min-h-[380px] overflow-hidden bg-[#141518] lg:col-span-5 lg:min-h-[520px]">
              <img
                src="/afsin-portrait.jpg"
                alt="Afsin Hassan"
                className="h-full w-full object-cover object-[50%_12%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />

              {/* Floating Frosted Card (Template 1) */}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease: EASE_PREMIUM }}
                className="group absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 rounded-2xl border border-white/25 bg-black/45 p-4 text-white backdrop-blur-md transition-all duration-300 hover:bg-black/55 sm:left-auto sm:w-[300px]"
              >
                <div>
                  <div className="text-[11px] text-white/70">Full-Time · Part-Time · Remote</div>
                  <div className="mt-0.5 text-sm font-medium text-white">Available for work</div>
                  <p className="mt-1 text-[11px] leading-snug text-white/75">
                    Share a few details, and I&apos;ll get back with a clear direction.
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#141414] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Auto-Scrolling Tech Icons Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE_PREMIUM }}
          className="relative mt-8 overflow-hidden border-b border-white/[0.07] pb-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-8 left-0 z-10 w-16 bg-gradient-to-r from-[#141518] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-8 z-10 w-16 bg-gradient-to-l from-[#141518] to-transparent"
          />

          <div className="animate-tech-marquee">
            {[0, 1].map((loopIdx) => (
              <div key={loopIdx} className="flex shrink-0 items-center gap-12 pr-12">
                {TECH_STRIP.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={`${loopIdx}-${tech.name}`}
                      className="flex items-center gap-2.5 text-[#8a8e96] transition-colors duration-200 hover:text-[#f4f4f2]"
                    >
                      <Icon className="h-4 w-4 text-[#8fb9a8]" />
                      <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
