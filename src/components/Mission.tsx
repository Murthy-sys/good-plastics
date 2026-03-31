'use client';

import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Mission() {
  return (
    <section className="py-24 md:py-36 bg-bg-alt" id="about">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left column - heading + visual element */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-accent" />
              <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
                About GoodPlastics
              </span>
            </span>
            <h2 className="font-serif text-heading-1 mb-10">
              Creating a shared sustainable future
            </h2>

            {/* Decorative element */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-[240px] h-[240px]">
                <div className="absolute inset-0 rounded-full border border-[rgb(var(--color-border))]" />
                <div className="absolute inset-6 rounded-full border border-dashed border-[rgb(var(--color-accent)/0.2)]" />
                <div className="absolute inset-12 rounded-full bg-[rgb(var(--color-accent)/0.05)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-[1.5rem] text-accent">20+ years</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - content */}
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="text-body text-foreground-secondary mb-5">
              As proud experts, our founders bring you over two decades of plastics manufacturing
              expertise, global partnerships and research and development; positioning GoodPlastics
              at the forefront of industry change. We support clients from the initial stages of
              product concept and design to full production and delivery.
            </motion.p>
            <motion.p variants={fadeUp} className="text-body text-foreground-secondary mb-5">
              Our team collaborates with top bioplastic experts from universities and private
              organizations worldwide and engages with advocacy groups and nonprofits that align
              with our mission.
            </motion.p>
            <motion.p variants={fadeUp} className="text-small text-foreground-muted mb-10">
              A notable milestone was the partnership with the University of Queensland (UQ),
              where Kulbir Dhanda (Founder and Director) and UQ professors successfully developed
              and trialed a 100% biodegradable PHA that decomposes in marine, freshwater, and
              soil environments, offering properties comparable to traditional plastics.
            </motion.p>

            <motion.blockquote
              variants={fadeUp}
              className="border-l-2 border-accent pl-6 py-1"
            >
              <p className="font-serif text-heading-3 text-foreground italic leading-relaxed">
                &ldquo;The spirit of GoodPlastics is rooted in creating a sustainable, shared
                future that positively impacts communities and our planet.&rdquo;
              </p>
              <cite className="block mt-4 text-small not-italic text-accent tracking-wider">
                &mdash; Kulbir Dhanda, Founder & Director
              </cite>
            </motion.blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
