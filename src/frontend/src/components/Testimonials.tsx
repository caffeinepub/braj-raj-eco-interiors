import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        'The professional ladies from Braj Raj Eco-Interiors transformed our ashram with their skilled craftsmanship. The work was completed on time and the natural mud walls have created a truly spiritual atmosphere.',
      author: 'Swami Radhakrishna',
      role: 'Ashram Manager, Vrindavan',
    },
    {
      quote:
        'Exceptional service and attention to detail. The eco-friendly plastering has given our resort a unique rustic charm that our guests absolutely love. Highly professional and punctual team.',
      author: 'Priya Sharma',
      role: 'Resort Owner, Goverdhan',
    },
    {
      quote:
        'We are delighted with the gobar mitti plastering in our home sadhana room. The walls breathe naturally and the odor-free finish exceeded our expectations. Truly authentic Vedic craftsmanship.',
      author: 'Rajesh & Meera Gupta',
      role: 'Homeowners, Barsana',
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <Card key={index} className="relative">
          <CardContent className="pt-6">
            <Quote className="mb-4 h-8 w-8 text-primary/30" />
            <p className="mb-4 text-sm leading-relaxed text-foreground/90">
              "{testimonial.quote}"
            </p>
            <div className="border-t border-border/40 pt-4">
              <p className="font-semibold text-foreground">{testimonial.author}</p>
              <p className="text-xs text-muted-foreground">{testimonial.role}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
