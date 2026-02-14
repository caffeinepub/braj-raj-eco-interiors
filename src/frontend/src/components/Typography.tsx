import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export function H1({ children, className }: TypographyProps) {
  return (
    <h1
      className={cn(
        'font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl',
        className
      )}
    >
      {children}
    </h1>
  );
}

export function H2({ children, className }: TypographyProps) {
  return (
    <h2
      className={cn(
        'font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl',
        className
      )}
    >
      {children}
    </h2>
  );
}

export function H3({ children, className }: TypographyProps) {
  return (
    <h3 className={cn('font-serif text-2xl font-semibold tracking-tight text-foreground', className)}>
      {children}
    </h3>
  );
}

export function Lead({ children, className }: TypographyProps) {
  return (
    <p className={cn('text-lg text-muted-foreground md:text-xl', className)}>
      {children}
    </p>
  );
}
