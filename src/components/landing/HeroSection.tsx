import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Creative production management</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          Brand, design and web production, run from one place.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
          OLAYO Flow keeps every creative engagement organised, from the first brief to the final delivery. Sign in
          to follow your work, or create an account to get started.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link to="/register">Create an account</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/login">Login</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
