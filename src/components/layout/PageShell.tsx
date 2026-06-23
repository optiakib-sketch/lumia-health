import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; to?: string }[];
}) {
  return (
    <section className="bg-gradient-to-br from-accent/60 via-background to-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:py-16">
        {breadcrumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
            <Link to="/" className="hover:text-primary">Home</Link>
            {breadcrumbs.map((b) => (
              <span key={b.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3" />
                {b.to ? <Link to={b.to} className="hover:text-primary">{b.label}</Link> : <span className="text-foreground font-semibold">{b.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">{eyebrow}</div>}
        <h1 className="text-3xl lg:text-5xl font-display font-bold tracking-tight max-w-3xl">{title}</h1>
        {description && <p className="mt-4 text-foreground/60 max-w-2xl leading-relaxed">{description}</p>}
      </div>
    </section>
  );
}

export function PageBody({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-7xl px-4 py-10">{children}</div>;
}
