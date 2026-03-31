'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    num: '01',
    title: 'Bio-Polymer',
    image: '/bio-polymer.jpg',
    desc: 'GoodPlastics specializes in developing products from fully biodegradable bioplastic that degrade in marine, freshwater and soil environments. We work with leading bio-plastic companies to enhance your environmental impact and promote a circular economy with next-life solutions.',
    tags: ['Health & Beauty', 'Food & Nutrition', 'Packaging', 'Mining', 'Defense', 'Consumable Goods'],
  },
  {
    num: '02',
    title: 'Project Management',
    image: '/project-management.jpg',
    desc: 'Whether you have an existing product and are making the shift to bioplastics or have a new concept, our expert team will guide you seamlessly through the process, managing every phase from planning to implementation.',
    tags: ['Planning', 'Implementation', 'Customised Solutions'],
  },
  {
    num: '03',
    title: 'Consultancy',
    image: '/consultancy.jpg',
    desc: 'We analyse your plastic usage, purpose and end-of-life requirements to create tailored strategies that integrate bio-plastics into your product lineup, helping your business achieve its environmental targets and maximise ROI.',
    tags: ['Analysis', 'Strategy', 'Global Network', 'ROI'],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Services() {
  return (
    <section className="py-24 md:py-36" id="services">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-accent" />
            <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
              Our Services
            </span>
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <h2 className="font-serif text-heading-1">
              End-to-end bioplastic transformation
            </h2>
            <div className="flex items-end">
              <p className="text-body-lg text-foreground-secondary max-w-[500px]">
                From concept and design to full production and delivery &mdash; we guide
                every step of your sustainability transition.
              </p>
            </div>
          </div>
        </div>

        {/* Service rows */}
        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.article
              key={service.num}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="group border-t border-[rgb(var(--color-border))] py-10 md:py-14"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Number + Title */}
                <div className="lg:col-span-4 flex items-start gap-6">
                  <span className="font-serif text-[2.5rem] md:text-[3rem] leading-none text-foreground-muted/40 group-hover:text-accent/40 transition-colors duration-500">
                    {service.num}
                  </span>
                  <div>
                    <h3 className="font-serif text-heading-2 mb-3 group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-caption font-medium
                                     bg-[rgb(var(--color-accent)/0.06)] text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-body text-foreground-secondary">
                    {service.desc}
                  </p>
                </div>

                {/* Image */}
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-bg-alt">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
          {/* Bottom border */}
          <div className="border-t border-[rgb(var(--color-border))]" />
        </div>
      </div>
    </section>
  );
}
