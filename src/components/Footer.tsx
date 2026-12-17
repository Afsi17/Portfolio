import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="font-mono text-xs text-[#7e828c]">
          © {CURRENT_YEAR} {PROFILE.name} · {PROFILE.location}
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7e828c] transition-colors hover:text-[#f4f4f2]"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
