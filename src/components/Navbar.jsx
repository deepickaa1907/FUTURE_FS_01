import { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white bg-[#dd8492]/95 backdrop-blur-md">      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-[#67071f] transition hover:text-[#eba0ec]"
        >
          <Terminal className="h-4 w-4 text-[#5c0e98]" />
          <span>{profile.name.toUpperCase()}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#67071f]/90 transition-colors hover:text-[#eba0ec]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-[#5c0e98] bg-[#5c0e98]/15 px-3.5 py-1.5 text-sm font-medium text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#67071f]"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-[#67071f] transition hover:text-[#eba0ec] md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white bg-[#dd8492] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[#67071f] transition hover:text-[#eba0ec]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="w-fit rounded-md border border-[#5c0e98] bg-[#5c0e98]/15 px-3.5 py-1.5 text-sm font-medium text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#67071f]"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}