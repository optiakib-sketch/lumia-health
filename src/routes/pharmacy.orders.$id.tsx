import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getOrder } from "@/lib/pharmacy.functions";
import { CheckCircle2, Circle, Package, Truck, Home } from "lucide-react";

export const Route = createFileRoute("/pharmacy/orders/$id")({
  head: () => ({ meta: [{ title: "Order — LuminaHealth Pharmacy" }] }),
  component: OrderDetail,
});

const STEPS = [
  { key: "received", label: "Received", icon: CheckCircle2 },
  { key: "packed", label: "Packed", icon: Package },
  { key: "shipped", label: "Out for delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Home },
];

function OrderDetail() {
  const { id } = Route.useParams();
  const fn = useServerFn(getOrder);
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", id],
    queryFn: () => fn({ data: { id } }),
  });

  if (isLoading) return <SiteShell><PageBody><div className="opacity-60">Loading…</div></PageBody></SiteShell>;
  if (!order) return <SiteShell><PageBody><div>Order not found. <Link to="/pharmacy/orders" className="text-primary underline">Back to orders</Link></div></PageBody></SiteShell>;

  const currentIdx = STEPS.findIndex((s) => s.key === order.tracking_status);
  const items = (order as any).pharmacy_order_items as Array<{ id: string; name: string; qty: number; unit_price: number }>;

  return (
    <SiteShell>
      <PageHero
        eyebrow={`Order ${order.order_code}`}
        title="Order details"
        description={`Placed ${new Date(order.created_at).toLocaleString()}`}
        breadcrumbs={[{ label: "Pharmacy", to: "/pharmacy" }, { label: "Orders", to: "/pharmacy/orders" }, { label: order.order_code }]}
      />
      <PageBody>
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold mb-5">Delivery progress</h2>
              <div className="flex items-center justify-between">
                {STEPS.map((s, i) => {
                  const done = i <= currentIdx;
                  const Icon = s.icon;
                  return (
                    <div key={s.key} className="flex-1 flex flex-col items-center text-center">
                      <div className={`size-10 grid place-items-center rounded-full ${done ? "bg-primary text-white" : "bg-accent text-primary-dark opacity-50"}`}>
                        {done ? <Icon className="size-5" /> : <Circle className="size-5" />}
                      </div>
                      <div className={`text-[11px] mt-1.5 font-bold ${done ? "" : "opacity-50"}`}>{s.label}</div>
                      {i < STEPS.length - 1 && (
                        <div className={`hidden sm:block absolute h-0.5 ${done ? "bg-primary" : "bg-border"}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold mb-3">Items</h2>
              <ul className="divide-y divide-border">
                {items?.map((it) => (
                  <li key={it.id} className="py-2 flex justify-between text-sm">
                    <span>{it.qty}× {it.name}</span>
                    <span className="font-bold">৳{(it.qty * Number(it.unit_price)).toFixed(0)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold mb-3">Delivery</h2>
              <div className="text-sm opacity-80">{order.address}</div>
              <div className="text-sm opacity-60 mt-1">Phone: {order.phone}</div>
              {order.notes && <div className="text-xs opacity-60 mt-2">Note: {order.notes}</div>}
            </div>
          </div>

          <aside className="bg-card border border-border rounded-2xl p-6 h-fit">
            <h2 className="font-display font-bold mb-3">Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><b>৳{Number(order.subtotal).toFixed(0)}</b></div>
              <div className="flex justify-between"><span>Delivery</span><b>৳{Number(order.delivery_fee).toFixed(0)}</b></div>
              <div className="flex justify-between text-base pt-2 border-t border-border"><span>Total</span><b className="text-primary">৳{Number(order.total).toFixed(0)}</b></div>
              <div className="text-xs opacity-60 mt-2 uppercase font-bold">Payment: {order.payment_status}</div>
            </div>
          </aside>
        </div>
      </PageBody>
    </SiteShell>
  );
}
