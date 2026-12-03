import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <Link
      to="/"
      aria-label="Olayo home"
      className={cn(
        'flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/60">
        <Zap className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
      </span>
      <span className="text-lg font-semibold tracking-tight">Olayo</span>
    </Link>
  );
}
