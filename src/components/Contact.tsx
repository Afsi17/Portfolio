import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { EASE_PREMIUM } from './motionConfig';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="scroll-mt-16 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left */}
            <div className="lg:col-span-4 lg:border-r lg:border-white/[0.07] lg:pr-8">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f4f2]">
                Let&apos;s
                <br />
                Connect
              </h2>
              <div className="mt-2.5 h-[2px] w-8 bg-[#8fb9a8]" />
              <p className="mt-4 text-sm leading-relaxed text-[#9ca0a8]">
                Currently open to full-time, part-time, and remote roles in Flutter engineering,
                product collaborations, and full-cycle application builds.
              </p>
            </div>

            {/* Center Info */}
            <div className="space-y-4 lg:col-span-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#1b1d22] text-[#8fb9a8]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#f4f4f2] hover:text-[#8fb9a8]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#1b1d22] px-2.5 py-1 font-mono text-[11px] text-[#9ca0a8] transition-colors hover:text-[#f4f4f2]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#8fb9a8]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#1b1d22] text-[#8fb9a8]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                    Phone
                  </div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono text-sm font-medium text-[#f4f4f2] hover:text-[#8fb9a8]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#1b1d22] text-[#8fb9a8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7e828c]">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#f4f4f2]">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            {/* Right Framed CTA */}
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => setFormOpen((prev) => !prev)}
                className="group flex w-full flex-col justify-between border border-[#8fb9a8]/50 bg-[#1b1d22] p-6 text-left text-[#f4f4f2] transition-all duration-300 hover:border-[#8fb9a8] hover:bg-[#8fb9a8] hover:text-[#141518]"
              >
                <span className="font-mono text-xs font-medium uppercase leading-relaxed tracking-[0.18em]">
                  Let&apos;s build
                  <br />
                  something
                  <br />
                  great together
                </span>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-mono text-[11px] opacity-70">
                    {formOpen ? 'Close message form' : 'Send a direct message'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#8fb9a8] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#141518]" />
                </div>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Expandable Clean Message Form */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmit}
                className="mt-10 rounded-2xl border border-white/[0.08] bg-[#1b1d22] p-6 shadow-lg sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <h3 className="font-serif text-2xl text-[#f4f4f2]">Send a message</h3>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    aria-label="Close message form"
                    className="rounded-md p-1 text-[#9ca0a8] hover:bg-white/5 hover:text-[#f4f4f2]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {submitted && (
                  <div className="mt-5 flex items-center gap-2 rounded-lg border border-[#8fb9a8]/30 bg-[#8fb9a8]/10 px-4 py-3 text-xs font-medium text-[#8fb9a8]">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>
                      Message recorded. For an immediate reply, email me at {PROFILE.email}.
                    </span>
                  </div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#a1a5ad]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#141518] px-3.5 py-2.5 text-sm text-[#f4f4f2] placeholder-[#5e626c] outline-none transition-colors focus:border-[#8fb9a8]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#a1a5ad]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#141518] px-3.5 py-2.5 text-sm text-[#f4f4f2] placeholder-[#5e626c] outline-none transition-colors focus:border-[#8fb9a8]"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#a1a5ad]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a few details about your project or role..."
                    className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#141518] px-3.5 py-2.5 text-sm text-[#f4f4f2] placeholder-[#5e626c] outline-none transition-colors focus:border-[#8fb9a8]"
                  />
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#f4f4f2] px-5 py-2.5 text-xs font-medium text-[#141518] transition-colors hover:bg-[#8fb9a8]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
