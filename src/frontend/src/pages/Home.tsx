import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import { H1, Lead } from '@/components/Typography';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection>
        <div className="container flex min-h-[500px] flex-col items-center justify-center px-4 text-center md:min-h-[600px] md:px-6">
          <H1 className="mb-6 max-w-4xl text-primary">
            Bring the Sanctity of Braj Raj into Your Home.
          </H1>
          <Lead className="mb-8 max-w-3xl">
            Authentic Gobar Mitti wall plastering by the skilled professional ladies of Vrindavan.
            Eco-friendly, spiritual, and durable.
          </Lead>
          <Button
            size="lg"
            className="text-base font-semibold"
            onClick={() => navigate({ to: '/contact' })}
          >
            Book a Consultation
          </Button>
        </div>
      </HeroSection>

      {/* Services Section */}
      <ServicesSection />

      {/* CTA Section */}
      <section className="w-full bg-muted/30 py-16 md:py-20">
        <div className="container px-4 text-center md:px-6">
          <h2 className="mb-4 font-serif text-3xl font-bold text-primary md:text-4xl">
            Ready to Transform Your Space?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base text-muted-foreground md:text-lg">
            Experience the timeless beauty and natural benefits of traditional Vedic plastering.
            Contact us today for a consultation.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
              Get Started
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: '/our-work' })}>
              View Our Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
