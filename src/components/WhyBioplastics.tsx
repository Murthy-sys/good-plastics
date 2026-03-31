'use client';

import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Renewable',
    desc: 'Made from renewable organic materials such as agricultural waste, vegetable oils or even food waste. No fossil fuels are required to produce this plastic.',
    tag: 'Zero Fossil Fuels',
  },
  {
    title: 'Carbon Emissions',
    desc: 'Switching to bioplastics reduces carbon emissions, in some cases by up to 80%, in comparison to traditional fossil-based plastics. By 2050, bioplastics could save 2.4B tons of CO\u2082 emissions.',
    tag: 'Up to 80% Reduction',
  },
  {
    title: 'Biodegradable',
    desc: '100% biodegradable in soil, marine and fresh water. This prevents over 1 million tons of single-use plastic waste from polluting our oceans and waterways each year.',
    tag: 'Soil + Marine + Freshwater',
  },
  {
    title: 'Non Toxic',
    desc: 'During decomposition, there is zero leaching of harmful chemicals and micro plastics. Bioplastics break down into organic matter safe for people, animals and the environment.',
    tag: 'Zero Harmful Chemicals',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function WhyBioplastics() {
  return (
    <section className="py-24 md:py-36 bg-bg-alt" id="why">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-20">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-accent" />
              <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
                Why Bioplastics
              </span>
            </span>
            <h2 className="font-serif text-heading-1">
              The sustainable alternative the world needs
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-7 flex items-end">
            <p className="text-body-lg text-foreground-secondary">
              Nature-inspired materials that decompose completely, leaving zero harmful
              residue in our ecosystems.
            </p>
          </div>
        </div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={container}
          className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgb(var(--color-border))]"
        >
          {benefits.map((benefit) => (
            <motion.article
              key={benefit.title}
              variants={item}
              className="bg-bg-alt p-8 md:p-10 lg:p-12 group"
            >
              <h3 className="font-serif text-heading-2 mb-4 group-hover:text-accent transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-body text-foreground-secondary mb-6 max-w-[440px]">
                {benefit.desc}
              </p>
              <span className="inline-block px-3 py-1.5 rounded-md text-caption font-semibold uppercase tracking-wider
                               bg-[rgb(var(--color-accent)/0.08)] text-accent">
                {benefit.tag}
              </span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
