import ServicesSection from '@/components/ServicesSection';
import { H2, Lead } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function Services() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="w-full border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <H2 className="mb-4 text-primary">Our Services</H2>
          <Lead className="mx-auto max-w-3xl">
            Professional Gobar Mitti plastering services that honor Vedic traditions while delivering
            modern durability and aesthetic excellence.
          </Lead>
        </div>
      </section>

      {/* Services Content */}
      <ServicesSection />

      {/* Why Choose Us */}
      <section className="w-full bg-muted/30 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h3 className="mb-6 text-center font-serif text-2xl font-semibold text-primary">
              Why Choose Braj Raj Eco-Interiors?
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-foreground/90 md:text-base">
              <p>
                Our team of skilled professional ladies from Vrindavan brings generations of traditional
                knowledge combined with modern professionalism. Each project is completed with
                meticulous attention to detail and unwavering commitment to quality.
              </p>
              <p>
                We use only authentic cow dung and natural mud materials, ensuring your space benefits
                from natural insulation, breathability, and the spiritual vibrations that come from
                these sacred materials. Our plastering is stable for 2+ years and completely odor-free.
              </p>
              <p>
                Whether you're creating a sacred space for spiritual practice, an eco-luxury resort
                experience, or a healthy home environment, we deliver timely, professional service that
                exceeds expectations.
              </p>
            </div>
            <div className="mt-8 text-center">
              <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
