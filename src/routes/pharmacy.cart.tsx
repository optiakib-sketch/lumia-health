import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useCart, cartTotals } from "@/lib/cart";
import { QtyControl } from "./pharmacy";
import { ShoppingCart } from "lucide-react";

export const Route = createFileRoute("/pharmacy/cart")({
  head: () => ({ meta: [{ title: "Cart — LuminaHealth Pharmacy" }] }),
  component: Cart,
});

function Cart() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const totals = cartTotals(items);
  const hasRx = items.some((i) => i.requiresRx);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Pharmacy"
        title="Your cart"
        description="Review items before checkout."
        breadcrumbs={[{ label: "Pharmacy", to: "/pharmacy" }, { label: "Cart" }]}
      />
      <PageBody>
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="size-12 mx-auto opacity-30 mb-4" />
            <div className="font-bold mb-2">Your cart is empty</div>
            <Link to="/pharmacy" className="text-primary font-bold underline">Browse pharmacy</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-3">
              {items.map((i) => (
                <div key={i.productId} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
                  <div className="flex-1">
                    <div className="font-bold text-sm">{i.name}</div>
                    {i.requiresRx && <div className="text-[10px] text-emergency font-bold mt-1">Rx required</div>}
                    <div className="text-xs opacity-60 mt-1">৳{i.price.toFixed(0)} each</div>
                  </div>
                  <QtyControl
                    qty={i.qty}
                    onMinus={() => setQty(i.productId, i.qty - 1)}
                    onPlus={() => setQty(i.productId, i.qty + 1)}
                    onRemove={() => remove(i.productId)}
                  />
                  <div className="font-bold text-primary w-20 text-right">৳{(i.price * i.qty).toFixed(0)}</div>
                </div>
              ))}
            </div>
            <aside className="bg-card border border-border rounded-2xl p-6 h-fit sticky top-24">
              <h2 className="font-display font-bold text-lg mb-4">Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><b>৳{totals.subtotal.toFixed(0)}</b></div>
                <div className="flex justify-between"><span>Delivery</span><b>{totals.delivery === 0 ? "Free" : `৳${totals.delivery}`}</b></div>
                <div className="flex justify-between text-base pt-3 border-t border-border"><span>Total</span><b className="text-primary">৳{totals.total.toFixed(0)}</b></div>
              </div>
              {hasRx && (
                <div className="mt-3 text-[11px] bg-emergency/10 text-emergency rounded-lg p-2">
                  Some items need a valid prescription. Our pharmacist will verify before dispatch.
                </div>
              )}
              <Link
                to="/pharmacy/checkout"
                className="mt-5 block bg-primary text-white text-center font-bold py-3 rounded-xl hover:bg-primary-dark transition-colors"
              >
                Checkout
              </Link>
              <Link to="/pharmacy" className="mt-2 block text-center text-xs opacity-60 underline">Continue shopping</Link>
            </aside>
          </div>
        )}
      </PageBody>
    </SiteShell>
  );
}
