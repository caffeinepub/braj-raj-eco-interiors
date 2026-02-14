import { ReactNode } from 'react';

interface HeroSectionProps {
  children: ReactNode;
}

export default function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="relative min-h-[500px] w-full overflow-hidden md:min-h-[600px]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/hero-mud-wall.dim_1920x1080.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/90" />
      </div>
      <div className="relative z-10">{children}</div>
    </section>
  );
}
