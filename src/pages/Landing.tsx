import { DepartmentsSection } from '@/components/landing/DepartmentsSection';
import { HeroSection } from '@/components/landing/HeroSection';
import { LandingHeader } from '@/components/landing/LandingHeader';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main>
        <HeroSection />
        <DepartmentsSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>OLAYO. Creative production and project management.</p>
          <p>© {new Date().getFullYear()} OLAYO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
