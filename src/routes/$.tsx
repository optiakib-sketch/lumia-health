import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";

export const Route = createFileRoute("/$")({
  head: () => ({ meta: [{ title: "Page not found — LuminaHealth" }] }),
  component: NotFound,
});

function NotFound() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="text-[140px] font-display font-black leading-none text-primary/20">404</div>
        <h1 className="font-display text-3xl font-bold mt-2">Page not found</h1>
        <p className="text-sm opacity-70 mt-2">The page you're looking for doesn't exist or has been moved. Need urgent help? Call 10678.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-bold text-sm transition-colors">Go home</Link>
          <Link to="/contact" className="border border-border px-6 py-3 rounded-full font-bold text-sm hover:bg-accent transition-colors">Contact us</Link>
        </div>
      </div>
    </SiteShell>
  );
}
