import { motion } from 'framer-motion';
import { SOFT_SKILLS } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { EASE_PREMIUM } from './motionConfig';

const SKILL_BARS = [
  { name: 'Flutter Development', level: 95 },
  { name: 'UI Building & Responsive Design', level: 92 },
  { name: 'REST API & FastAPI Integration', level: 88 },
  { name: 'Security Tools & Certificate Pinning', level: 85 },
  { name: 'Windows / Linux & Network Support', level: 85 },
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 border-b border-white/[0.07] pb-16 lg:grid-cols-12">
          {/* Left: Skills & Toolkit */}
          <Reveal className="lg:col-span-5 lg:border-r lg:border-white/[0.07] lg:pr-10">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
              Skills &amp; Toolkit
            </h2>
            <div className="mt-2.5 h-[2px] w-8 bg-[#8fb9a8]" />

            <div className="mt-8 space-y-5">
              {SKILL_BARS.map((skill, idx) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#e4e6eb]">{skill.name}</span>
                    <span className="font-mono text-[11px] text-[#7e828c]">{skill.level}%</span>
                  </div>
                  <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.8, delay: idx * 0.07, ease: EASE_PREMIUM }}
                      className="h-full rounded-full bg-[#8fb9a8]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7e828c]">
                Soft Skills
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SOFT_SKILLS.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-[#1b1d22] px-2.5 py-1 text-xs text-[#c4c7ce]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Impact & Editorial Quote */}
          <Reveal delay={0.1} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
                Engineering Impact
              </h2>
              <div className="mt-2.5 h-[2px] w-8 bg-[#8fb9a8]" />

              <div className="mt-8 grid grid-cols-3 gap-6">
                <div>
                  <div className="font-serif text-4xl tracking-tight text-[#f4f4f2] sm:text-5xl">
                    100%
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                    Flutter Front-End Architecture
                  </div>
                </div>
                <div>
                  <div className="font-serif text-4xl tracking-tight text-[#f4f4f2] sm:text-5xl">
                    7+
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                    Multi-Tenant ERP Branches
                  </div>
                </div>
                <div>
                  <div className="font-serif text-4xl tracking-tight text-[#f4f4f2] sm:text-5xl">
                    55%
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                    Admin Time Saved
                  </div>
                </div>
              </div>
            </div>

            <blockquote className="mt-10 rounded-xl border border-white/[0.08] bg-[#1b1d22] p-6">
              <div className="font-serif text-3xl leading-none text-[#8fb9a8]">“</div>
              <p className="mt-2 text-sm leading-relaxed text-[#c4c7ce]">
                Combining clean Flutter UI engineering with hands-on IT infrastructure and network
                troubleshooting—building software that is both refined on screen and dependable in
                production.
              </p>
              <footer className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[#7e828c]">
                Afsin Hassan · Independent Startup Builder
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
