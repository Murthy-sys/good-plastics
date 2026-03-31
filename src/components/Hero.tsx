'use client';

import { DicedHeroSection } from '@/components/ui/diced-hero-section';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="pt-28 md:pt-32 pb-8" id="hero">
      <DicedHeroSection
        topText="Redefining Sustainability"
        mainText="Pioneering Plastic with Purpose."
        subMainText="GoodPlastics is a customer-centric plastics manufacturer and supplier, offering a full suite of bioplastic capabilities. Our mission is to eliminate forever plastics by revolutionizing the industry with 100% biodegradable bio-plastics that leave no trace. Ever."
        buttonText="Get Started"
        slides={[
          {
            title: "Bio-Polymer Solutions",
            image: "/bio-polymer.jpg",
          },
          {
            title: "Project Management",
            image: "/project-management.jpg",
          },
          {
            title: "Consultancy",
            image: "/consultancy.jpg",
          },
          {
            title: "Sustainable Future",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1920&auto=format&fit=crop",
          },
        ]}
        onMainButtonClick={() => scrollTo('#contact')}
        topTextStyle={{
          color: "var(--diced-hero-section-top-text)",
          fontSize: "0.875rem",
        }}
        mainTextStyle={{
          fontSize: "clamp(2.6rem, 5.5vw, 4.5rem)",
          gradient: "linear-gradient(135deg, var(--diced-hero-section-main-gradient-from), var(--diced-hero-section-main-gradient-to))",
        }}
        subMainTextStyle={{
          color: "var(--diced-hero-section-sub-text)",
          fontSize: "1.05rem",
        }}
        buttonStyle={{
          backgroundColor: "var(--diced-hero-section-button-bg)",
          color: "var(--diced-hero-section-button-fg)",
          borderRadius: "2rem",
          hoverColor: "var(--diced-hero-section-button-hover-bg)",
          hoverForeground: "var(--diced-hero-section-button-hover-fg)",
        }}
        separatorColor="var(--diced-hero-section-separator)"
        maxContentWidth="1400px"
        mobileBreakpoint={768}
        fontFamily="var(--font-sans), system-ui, sans-serif"
      />
    </section>
  );
}
