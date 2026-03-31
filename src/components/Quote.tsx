'use client';

import { motion } from 'framer-motion';

export default function Quote() {
  return (
    <section className="bg-bg-alt py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="max-w-[800px] mx-auto text-center"
        >
          <blockquote className="relative">
            <span
              className="absolute -top-6 left-1/2 -translate-x-1/2 font-serif text-[7rem] leading-none text-accent opacity-15 select-none pointer-events-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <p className="font-serif text-heading-2 text-foreground leading-relaxed italic relative z-10">
              If we move to a regenerative model, we begin to emulate natural systems.
              There is no waste in nature. When a leaf falls from a tree it feeds the forest.
            </p>
          </blockquote>
          <figcaption className="mt-8 text-small text-foreground-muted tracking-[0.1em] uppercase">
            &mdash; Ellen MacArthur Foundation
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
