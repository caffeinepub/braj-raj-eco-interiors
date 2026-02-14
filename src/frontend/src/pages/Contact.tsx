import { H2, Lead } from '@/components/Typography';
import ContactForm from '@/components/ContactForm';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="w-full border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 text-center md:px-6">
          <H2 className="mb-4 text-primary">Contact Us</H2>
          <Lead className="mx-auto max-w-3xl">
            Ready to transform your space with authentic Gobar Mitti plastering? Get in touch with us
            today.
          </Lead>
        </div>
      </section>

      {/* Contact Content */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="mb-6 font-serif text-2xl font-semibold text-primary">
                  Get in Touch
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                  We serve the sacred regions of Vrindavan, Barsana, Gokul, and Goverdhan. Contact us
                  to discuss your project and receive a personalized consultation.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-foreground">Support Line</p>
                    <a
                      href={`tel:${SITE_CONFIG.phoneNumber}`}
                      className="text-base font-medium text-primary hover:underline"
                    >
                      {SITE_CONFIG.phoneNumberDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-foreground">Service Areas</p>
                    <p className="text-sm text-muted-foreground">
                      Vrindavan, Barsana, Gokul, Goverdhan & surrounding regions
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/30 p-6">
                <div className="mb-4 flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 text-primary" />
                  <h4 className="font-serif text-lg font-semibold text-foreground">
                    Chat on WhatsApp
                  </h4>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  For quick responses and instant communication, reach out to us on WhatsApp.
                </p>
                <Button asChild className="w-full gap-2" size="lg">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open WhatsApp Chat
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-lg border border-border bg-card p-6 md:p-8">
              <h3 className="mb-6 font-serif text-xl font-semibold text-foreground">
                Book a Consultation
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
