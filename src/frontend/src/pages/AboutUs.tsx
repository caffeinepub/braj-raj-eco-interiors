import { H2, Lead } from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { Heart, Users, Award, Clock } from 'lucide-react';

export default function AboutUs() {
  const navigate = useNavigate();

  const values = [
    {
      icon: Heart,
      title: 'Empowering Women',
      description:
        'We provide meaningful employment and skill development opportunities to the professional ladies of Vrindavan, supporting their families and preserving traditional crafts.',
    },
    {
      icon: Users,
      title: 'Vedic Heritage',
      description:
        'Our work preserves the ancient Vedic art of gobar mitti plastering, passing down generations of knowledge and maintaining sacred traditions.',
    },
    {
      icon: Award,
      title: 'Skilled Craftsmanship',
      description:
        'Every member of our team is trained in traditional techniques and modern quality standards, ensuring exceptional results on every project.',
    },
    {
      icon: Clock,
      title: 'Punctuality & Professionalism',
      description:
        'We pride ourselves on timely project completion, clear communication, and professional service that respects your time and space.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="w-full border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <H2 className="mb-4 text-primary">About Us</H2>
          <Lead className="mx-auto max-w-3xl">
            Preserving Vedic traditions while empowering the women of Vrindavan through skilled,
            professional craftsmanship.
          </Lead>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <h3 className="mb-6 text-center font-serif text-2xl font-semibold text-primary">
              Our Mission
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-foreground/90 md:text-base">
              <p>
                Braj Raj Eco-Interiors was founded with a dual purpose: to preserve the sacred Vedic
                art of gobar mitti (cow dung and mud) plastering and to empower the professional ladies
                of Vrindavan with meaningful, dignified employment.
              </p>
              <p>
                In the holy land of Braj, where Lord Krishna performed his divine pastimes, we honor
                the sanctity of the cow and the earth by using only natural, eco-friendly materials.
                Our traditional plastering techniques create spaces that breathe naturally, insulate
                effectively, and carry the spiritual vibrations of authentic Vedic craftsmanship.
              </p>
              <p>
                Every project we undertake is completed with the highest standards of professionalism,
                punctuality, and quality. Our skilled artisans bring generations of knowledge combined
                with modern reliability, ensuring your space is transformed on time and beyond
                expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="w-full bg-muted/30 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <h3 className="mb-10 text-center font-serif text-2xl font-semibold text-primary">
            Our Values
          </h3>
          <div className="grid gap-8 md:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">
                      {value.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <h3 className="mb-4 font-serif text-2xl font-semibold text-primary">
            Work With Us
          </h3>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-muted-foreground md:text-base">
            Experience the difference of authentic Vedic craftsmanship combined with modern
            professionalism. Let's create something beautiful together.
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
