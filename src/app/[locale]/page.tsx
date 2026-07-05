import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CarsSection } from '@/components/CarsSection';
import { Features } from '@/components/Features';
import { Stats } from '@/components/Stats';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { FloatingButtons } from '@/components/FloatingButtons';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CarsSection />
        <Features />
        <Stats />
        <Testimonials locale={locale as 'en' | 'ar'} />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
