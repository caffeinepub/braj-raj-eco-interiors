import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Hotel, Home } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: 'Ashram & Temple Seva',
      description:
        'Traditional plastering for spiritual stability and vibration. Enhance the sacred atmosphere of your spiritual space with authentic Vedic techniques.',
    },
    {
      icon: Hotel,
      title: 'Eco-Hotels & Resorts',
      description:
        'Aesthetic mud art for a rustic, premium village feel. Create an authentic eco-luxury experience that connects guests with nature.',
    },
    {
      icon: Home,
      title: 'Residential Havens',
      description:
        'Healthy, breathable walls for home sadhana rooms. Transform your living space into a sanctuary of peace and natural wellness.',
    },
  ];

  const features = [
    'Stable for 2+ Years',
    'Odor-free',
    'Natural Insulation',
    'Handcrafted by Brajwasis',
  ];

  return (
    <section className="w-full py-12 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
            Professional Gobar Mitti wall plastering and painting services for spiritual and eco-conscious spaces
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-serif text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {features.map((feature, index) => (
            <Badge key={index} variant="secondary" className="px-4 py-2 text-sm font-medium">
              {feature}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
