'use client';

import Image from 'next/image';
import { useTheme } from './ThemeProvider';

const navItems = [
  { label: 'Why Bioplastics', href: '#why' },
  { label: 'Technology', href: '#technology' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const connectItems = [
  { label: 'Email Us', href: 'mailto:contact@goodplastics.com.au' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/goodplastics', external: true },
];

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="border-t border-[rgb(var(--color-border))] pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <Image
              src={theme === 'dark' ? '/logo-white.png' : '/logo-dark.png'}
              alt="GoodPlastics"
              width={95}
              height={30}
              className="mb-4"
            />
            <p className="text-small text-foreground-secondary max-w-[360px] leading-relaxed">
              At GoodPlastics, we combine innovation and sustainability to provide
              tailored bioplastic solutions, expert project management, and
              strategic consulting.
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-caption font-semibold uppercase tracking-[0.15em] text-foreground-muted mb-5">
              Navigate
            </h4>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-small text-foreground-secondary mb-2.5
                           hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h4 className="text-caption font-semibold uppercase tracking-[0.15em] text-foreground-muted mb-5">
              Connect
            </h4>
            {connectItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block text-small text-foreground-secondary mb-2.5
                           hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[rgb(var(--color-border))] gap-3">
          <p className="text-caption text-foreground-muted">
            &copy; {new Date().getFullYear()} GoodPlastics. All rights reserved.
          </p>
          <p className="text-caption text-foreground-muted">
            Redefining Sustainability
          </p>
        </div>
      </div>
    </footer>
  );
}
