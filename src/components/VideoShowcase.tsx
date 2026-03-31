'use client';

import { motion } from 'framer-motion';

export default function VideoShowcase() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
        >
          {/* Label */}
          <span className="inline-flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-accent" />
            <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
              Our Vision
            </span>
          </span>
          <h2 className="font-serif text-heading-1 mb-10 max-w-[600px]">
            See the future of sustainable plastics
          </h2>

          {/* Video */}
          <div className="relative rounded-2xl overflow-hidden bg-bg-alt border border-[rgb(var(--color-border))]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto block"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
