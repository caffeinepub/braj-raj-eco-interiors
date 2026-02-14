import WorkGallery from '@/components/WorkGallery';
import Testimonials from '@/components/Testimonials';
import { H2, Lead } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function OurWork() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="w-full border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <H2 className="mb-4 text-primary">Our Work</H2>
          <Lead className="mx-auto max-w-3xl">
            Explore our portfolio of authentic Gobar Mitti plastering projects across Vrindavan,
            Barsana, Gokul, and Goverdhan.
          </Lead>
        </div>
      </section>

      {/* Gallery */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <h3 className="mb-8 text-center font-serif text-2xl font-semibold text-primary">
            Project Gallery
          </h3>
          <WorkGallery />
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full bg-muted/30 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <h3 className="mb-4 text-center font-serif text-2xl font-semibold text-primary">
            What Our Clients Say
          </h3>
          <p className="mb-10 text-center text-sm text-muted-foreground md:text-base">
            Hear from ashram managers, resort owners, and homeowners who have experienced our
            professional service.
          </p>
          <Testimonials />
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <h3 className="mb-4 font-serif text-2xl font-semibold text-primary">
            Ready to Start Your Project?
          </h3>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-muted-foreground md:text-base">
            Let us bring the same quality and craftsmanship to your space. Contact us today for a
            consultation.
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
            Book a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
