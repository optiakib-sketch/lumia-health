import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listMyOrders } from "@/lib/pharmacy.functions";
import { Package } from "lucide-react";

export const Route = createFileRoute("/pharmacy/orders")({
  head: () => ({ meta: [{ title: "My Orders — LuminaHealth Pharmacy" }] }),
  component: Orders,
});

const STATUS_COLORS: Record<string, string> = {
  received: "bg-blue-100 text-blue-700",
  packed: "bg-amber-100 text-amber-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-rose-100 text-rose-700",
  pending: "bg-slate-100 text-slate-700",
};

function Orders() {
  const fn = useServerFn(listMyOrders);
  const { data: orders = [], isLoading, error } = useQuery({
    queryKey: ["my-orders"],
    queryFn: () => fn(),
  });

  return (
    <SiteShell>
      <PageHero
        eyebrow="Pharmacy"
        title="My orders"
        description="Track your medicine deliveries."
        breadcrumbs={[{ label: "Pharmacy", to: "/pharmacy" }, { label: "Orders" }]}
      />
      <PageBody>
        {isLoading && <div className="opacity-60">Loading…</div>}
        {error && <div className="text-emergency text-sm">Sign in to view your orders.</div>}
        {!isLoading && !error && orders.length === 0 && (
          <div className="text-center py-16">
            <Package className="size-12 mx-auto opacity-30 mb-3" />
            <div className="opacity-60 mb-3">No orders yet.</div>
            <Link to="/pharmacy" className="text-primary font-bold underline">Order medicines</Link>
          </div>
        )}
        <div className="grid gap-3">
          {orders.map((o: any) => (
            <Link
              key={o.id}
              to="/pharmacy/orders/$id"
              params={{ id: o.id }}
              className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between hover:border-primary transition-colors"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold">{o.order_code}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${STATUS_COLORS[o.tracking_status] || "bg-slate-100"}`}>
                    {o.tracking_status}
                  </span>
                </div>
                <div className="text-xs opacity-60 mt-1">{new Date(o.created_at).toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-primary">৳{Number(o.total).toFixed(0)}</div>
                <div className="text-[10px] opacity-60 uppercase font-bold">{o.payment_status}</div>
              </div>
            </Link>
          ))}
        </div>
      </PageBody>
    </SiteShell>
  );
}
