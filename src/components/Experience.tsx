import { EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 border-b border-white/[0.07] pb-16 lg:grid-cols-12">
          {/* Work Experience */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
                Work Experience
              </h2>
              <div className="mt-2.5 h-[2px] w-8 bg-[#8fb9a8]" />
            </Reveal>

            <div className="mt-8 divide-y divide-white/[0.07] border-t border-white/[0.07]">
              {EXPERIENCES.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.08}>
                  <div className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-[#f4f4f2]">{exp.role}</h3>
                        <p className="text-xs font-medium text-[#8fb9a8]">{exp.company}</p>
                      </div>
                      <span className="font-mono text-xs text-[#7e828c]">
                        {exp.period} · {exp.duration}
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#a1a5ad]">
                      {exp.highlights.map((item) => {
                        const colonIdx = item.indexOf(':');
                        const hasPrefix = colonIdx !== -1 && colonIdx < 40;
                        const prefix = hasPrefix ? item.slice(0, colonIdx + 1) : '';
                        const rest = hasPrefix ? item.slice(colonIdx + 1) : item;

                        return (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8fb9a8]" />
                            <span>
                              {hasPrefix && (
                                <strong className="font-medium text-[#f4f4f2]">{prefix}</strong>
                              )}
                              {rest}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div id="education" className="scroll-mt-16 lg:col-span-5">
            <Reveal>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
                Education
              </h2>
              <div className="mt-2.5 h-[2px] w-8 bg-[#8fb9a8]" />
            </Reveal>

            <div className="mt-8 divide-y divide-white/[0.07] border-t border-white/[0.07]">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 0.08}>
                  <div className="py-6">
                    <span className="font-mono text-xs text-[#7e828c]">{edu.period}</span>
                    <h3 className="mt-1 text-base font-semibold text-[#f4f4f2]">{edu.degree}</h3>
                    <p className="mt-0.5 text-sm text-[#a1a5ad]">{edu.institution}</p>
                    {edu.note && (
                      <p className="mt-2.5 rounded-lg border border-white/[0.07] bg-[#1b1d22] px-3.5 py-2 text-xs text-[#c4c7ce]">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
