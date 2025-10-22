import Hero from '../components/Hero';
import About from '../components/About';
import Treatments from '../components/Treatments';
import WhyChooseUs from '../components/WhyChooseUs';
import BeforeAfter from '../components/BeforeAfter';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Treatments />
      <WhyChooseUs />
      <BeforeAfter />
      <Testimonials />
      <CTA />
    </>
  );
}
