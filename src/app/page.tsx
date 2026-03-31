import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import VideoShowcase from '@/components/VideoShowcase';
import WhyBioplastics from '@/components/WhyBioplastics';
import PHATechnology from '@/components/PHATechnology';
import Quote from '@/components/Quote';
import Services from '@/components/Services';
import Mission from '@/components/Mission';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoShowcase />
        <WhyBioplastics />
        <PHATechnology />
        <Quote />
        <Services />
        <Mission />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
