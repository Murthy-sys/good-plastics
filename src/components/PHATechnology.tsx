'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const comparison = [
  { feature: 'Biodegradable', pha: true, pet: false, pla: 'partial' as const },
  { feature: 'Carbon Neutral', pha: true, pet: false, pla: 'partial' as const },
  { feature: 'Marine Safe', pha: true, pet: false, pla: false },
  { feature: 'Freshwater Safe', pha: true, pet: false, pla: false },
  { feature: 'Soil Safe', pha: true, pet: false, pla: 'partial' as const },
  { feature: 'Non-Toxic Decomposition', pha: true, pet: false, pla: true },
  { feature: 'Renewable Source', pha: true, pet: false, pla: true },
];

function StatusIcon({ value }: { value: boolean | 'partial' }) {
  if (value === true) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-accent">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (value === 'partial') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-warm">
        <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-foreground-muted">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function PHATechnology() {
  return (
    <section className="py-24 md:py-36" id="technology">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <span className="inline-flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-accent" />
          <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
            Our Technology
          </span>
        </span>
        <h2 className="font-serif text-heading-1 mb-6 max-w-[600px]">
          ...but more specifically, why PHA?
        </h2>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-14 items-start">
          {/* Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <h3 className="font-serif text-heading-3 text-accent mb-4">PHA vs PET & PLA</h3>
            <p className="text-body text-foreground-secondary mb-4">
              There&apos;s a lot of information or misinformation out there about sustainable plastic,
              so it&apos;s important to clarify why PHA is the superior choice when talking
              &apos;true sustainability&apos;. Materials such as PET and PLA are available and
              often marketed as sustainable but inherent roadblocks remain when aiming to achieve
              a circular economy.
            </p>
            <p className="text-body text-foreground-secondary mb-8">
              PET, which is highly durable and recyclable, is petroleum-based &mdash; derived from
              a finite resource. We also know that only 7&ndash;9% of recyclables are actually
              recycled. PLA is a step better as it is made from renewable resources such as corn
              starch or sugar cane. However, it requires very specific industrial conditions for composting.
            </p>

            {/* Comparison table */}
            <div className="border border-[rgb(var(--color-border))] rounded-xl overflow-hidden">
              <table className="w-full text-small">
                <thead>
                  <tr className="border-b border-[rgb(var(--color-border))]">
                    <th className="text-left p-4 font-semibold text-foreground-secondary">Feature</th>
                    <th className="text-center p-4 font-bold text-accent">PHA</th>
                    <th className="text-center p-4 font-semibold text-foreground-muted">PET</th>
                    <th className="text-center p-4 font-semibold text-foreground-muted">PLA</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={i} className={i < comparison.length - 1 ? 'border-b border-[rgb(var(--color-border))]' : ''}>
                      <td className="p-4 text-foreground-secondary">{row.feature}</td>
                      <td className="p-4 text-center"><span className="inline-flex justify-center"><StatusIcon value={row.pha} /></span></td>
                      <td className="p-4 text-center"><span className="inline-flex justify-center"><StatusIcon value={row.pet} /></span></td>
                      <td className="p-4 text-center"><span className="inline-flex justify-center"><StatusIcon value={row.pla} /></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Visual - PHA circle */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative w-[280px] md:w-[340px] aspect-square flex items-center justify-center">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-[rgb(var(--color-border))]" />
              <div className="absolute inset-3 rounded-full border border-dashed border-[rgb(var(--color-accent)/0.2)]" />

              {/* Center */}
              <div className="relative z-10 text-center">
                <span className="font-serif text-[3.5rem] leading-none text-accent block">PHA</span>
                <span className="text-small text-foreground-secondary mt-2 block">Polyhydroxyalkanoate</span>
              </div>

              {/* Orbiting labels */}
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-surface border border-[rgb(var(--color-border))] rounded-lg text-caption font-medium text-foreground-secondary">
                Marine Safe
              </span>
              <span className="absolute -bottom-3 left-[8%] px-3 py-1.5 bg-surface border border-[rgb(var(--color-border))] rounded-lg text-caption font-medium text-foreground-secondary">
                Soil Biodegradable
              </span>
              <span className="absolute -bottom-3 right-[8%] px-3 py-1.5 bg-surface border border-[rgb(var(--color-border))] rounded-lg text-caption font-medium text-foreground-secondary">
                Freshwater Safe
              </span>
            </div>
          </motion.div>
        </div>

        {/* Circular Economy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mt-24 max-w-3xl mx-auto text-center"
        >
          <h3 className="font-serif text-heading-2 mb-6">
            <span className="text-accent">Circular Economy</span>
          </h3>
          <p className="text-body text-foreground-secondary">
            As these bioplastics break down into non-toxic chemicals like CO&#8322;, water and biomass,
            they often replenish and give back vital nutrients to the environment in which they are
            decomposing &mdash; helping to continue the loop and achieve a circular economy.
          </p>
          <div className="mt-10 rounded-xl overflow-hidden border border-[rgb(var(--color-border))]">
            <Image
              src="/pha-diagram.png"
              alt="PHA Circular Economy Diagram"
              width={768}
              height={400}
              className="w-full h-auto"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
