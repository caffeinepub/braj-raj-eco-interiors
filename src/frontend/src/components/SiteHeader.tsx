import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Our Work', path: '/our-work' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/assets/generated/braj-raj-logo.dim_512x512.png"
            alt="Braj Raj Eco-Interiors"
            className="h-10 w-10 object-contain"
          />
          <span className="hidden font-serif text-lg font-semibold text-primary sm:inline-block">
            Braj Raj Eco-Interiors
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Call Now Button (Desktop) */}
        <div className="hidden items-center space-x-4 md:flex">
          <Button asChild size="default" className="gap-2">
            <a href={`tel:${SITE_CONFIG.phoneNumber}`}>
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm" variant="outline" className="gap-1">
            <a href={`tel:${SITE_CONFIG.phoneNumber}`}>
              <Phone className="h-3 w-3" />
              Call
            </a>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <div className="flex flex-col space-y-4 pt-8">
                <div className="flex items-center space-x-2 pb-4">
                  <img
                    src="/assets/generated/braj-raj-logo.dim_512x512.png"
                    alt="Braj Raj Eco-Interiors"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="font-serif text-base font-semibold text-primary">
                    Braj Raj Eco-Interiors
                  </span>
                </div>
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.path}>
                    <Link
                      to={link.path}
                      className="text-base font-medium text-foreground/80 transition-colors hover:text-primary"
                      activeProps={{ className: 'text-primary font-semibold' }}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
