import { Clapperboard, Code2, Palette, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Department {
  name: string;
  description: string;
  icon: LucideIcon;
  accentClassName: string;
}

const departments: Department[] = [
  {
    name: 'Brand & Production',
    description: 'Campaign strategy, video, photography and content produced end to end.',
    icon: Clapperboard,
    accentClassName: 'bg-mode-media/10 text-mode-media',
  },
  {
    name: 'Creative & Design',
    description: 'Identity, art direction and graphic design shaped around your brand.',
    icon: Palette,
    accentClassName: 'bg-mode-design/10 text-mode-design',
  },
  {
    name: 'Web & Tech',
    description: 'Websites, web apps and digital products built on solid engineering.',
    icon: Code2,
    accentClassName: 'bg-mode-web/10 text-mode-web',
  },
];

export function DepartmentsSection() {
  return (
    <section id="departments" aria-labelledby="departments-heading" className="mx-auto max-w-6xl px-6 pb-24">
      <div className="mb-10 max-w-2xl space-y-3">
        <h2 id="departments-heading" className="text-3xl font-semibold tracking-tight text-balance">
          Three departments. One production line.
        </h2>
        <p className="text-muted-foreground text-pretty">
          Each engagement moves through the teams that need it, with one shared view of the work.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {departments.map((department) => (
          <article key={department.name} className="space-y-4 rounded-xl border border-border bg-card p-6">
            <span
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-lg',
                department.accentClassName
              )}
            >
              <department.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold">{department.name}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{department.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
