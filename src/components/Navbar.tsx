'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { label: 'Why Bioplastics', href: '#why' },
  { label: 'Technology', href: '#technology' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? 'py-3 px-6 md:px-10 lg:px-16 bg-bg/90 backdrop-blur-md border-b border-[rgb(var(--color-border))]'
          : 'py-5 px-6 md:px-10 lg:px-16'
        }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="relative z-[60]"
        >
          <Image
            src={theme === 'dark' ? '/logo-white.png' : '/logo-dark.png'}
            alt="GoodPlastics"
            width={105}
            height={34}
            priority
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-small font-medium text-foreground-secondary hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/goodplastics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-small font-medium text-foreground-secondary hover:text-foreground transition-colors duration-300"
          >
            LinkedIn
          </a>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full border border-[rgb(var(--color-border))] flex items-center justify-center
                       text-foreground-secondary hover:text-foreground hover:border-foreground-secondary transition-all duration-300"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* CTA */}
          <a
            href="#contact"
            className="text-small font-semibold px-6 py-2.5 rounded-full
                       bg-accent text-white transition-all duration-300
                       hover:bg-accent-hover"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex md:hidden items-center gap-3 relative z-[60]">
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-full border border-[rgb(var(--color-border))] flex items-center justify-center
                       text-foreground-secondary"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="flex flex-col gap-[5px]"
          >
            <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
            <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-50 bg-bg flex flex-col items-start justify-center px-8 gap-6
                     transition-all duration-500 md:hidden
                     ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="font-serif text-heading-2 text-foreground"
          >
            {link.label}
          </a>
        ))}
        <div className="mt-4 pt-6 border-t border-[rgb(var(--color-border))] w-full">
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="inline-block text-small font-semibold px-8 py-3 rounded-full bg-accent text-white"
          >
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
}
