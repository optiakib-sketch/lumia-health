import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { blogPosts } from "@/lib/data/hospital";
import { Newspaper, Clock } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Health Blog — LuminaHealth" },
      { name: "description", content: "Health tips, disease awareness, nutrition, mental health, and medical news from our doctors." },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Health Blog"
        title="Stories, tips and news from our doctors"
        breadcrumbs={[{ label: "Blog" }]}
      />
      <PageBody>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all">
              <div className="aspect-[16/10] bg-gradient-to-br from-primary/30 to-accent grid place-items-center">
                <Newspaper className="size-12 text-primary/40" />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
                  {p.category} <span className="opacity-50">·</span> <Clock className="size-3" /> {p.readTime} min
                </div>
                <h3 className="font-display font-bold leading-tight">{p.title}</h3>
                <p className="text-xs opacity-60 mt-2 leading-relaxed">{p.excerpt}</p>
                <div className="mt-4 pt-4 border-t border-border text-[11px] opacity-60">{p.author} · {p.date}</div>
              </div>
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
