import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useCart, cartTotals } from "@/lib/cart";
import { useServerFn } from "@tanstack/react-start";
import { placeOrder } from "@/lib/pharmacy.functions";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/pharmacy/checkout")({
  head: () => ({ meta: [{ title: "Checkout — LuminaHealth Pharmacy" }] }),
  component: Checkout,
});

function Checkout() {
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const totals = cartTotals(items);
  const place = useServerFn(placeOrder);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [form, setForm] = useState({ address: "", phone: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string; code: string; total: number } | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
  }, []);

  if (items.length === 0 && !done) {
    return (
      <SiteShell>
        <PageBody>
          <div className="text-center py-20">
            <div className="opacity-60 mb-3">Your cart is empty.</div>
            <Link to="/pharmacy" className="text-primary font-bold underline">Browse medicines</Link>
          </div>
        </PageBody>
      </SiteShell>
    );
  }

  if (done) {
    return (
      <SiteShell>
        <PageBody>
          <div className="max-w-md mx-auto bg-card border border-border rounded-3xl p-8 text-center">
            <CheckCircle2 className="size-14 text-primary mx-auto mb-3" />
            <h1 className="font-display text-2xl font-bold">Order placed</h1>
            <p className="opacity-60 mt-1 text-sm">We'll call to confirm your delivery slot within an hour.</p>
            <div className="mt-5 bg-accent/40 rounded-2xl p-4">
              <div className="text-xs opacity-60">Order code</div>
              <div className="font-display text-2xl font-bold text-primary">{done.code}</div>
              <div className="text-xs opacity-60 mt-2">Total ৳{done.total.toFixed(0)} · Cash on Delivery</div>
            </div>
            <div className="flex gap-2 mt-5">
              <Link to="/pharmacy/orders" className="flex-1 bg-primary text-white py-2.5 rounded-xl font-bold">Track order</Link>
              <Link to="/pharmacy" className="flex-1 bg-accent text-primary-dark py-2.5 rounded-xl font-bold">Keep shopping</Link>
            </div>
          </div>
        </PageBody>
      </SiteShell>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await place({
        data: {
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          address: form.address,
          phone: form.phone,
          notes: form.notes || undefined,
        },
      });
      clear();
      setDone(res);
    } catch (err: any) {
      setError(err?.message || "Could not place order");
    } finally {
      setBusy(false);
    }
  }

  if (authed === false) {
    return (
      <SiteShell>
        <PageBody>
          <div className="max-w-md mx-auto bg-card border border-border rounded-3xl p-8 text-center">
            <div className="font-display text-xl font-bold mb-2">Sign in to checkout</div>
            <p className="opacity-60 text-sm mb-5">Your cart is saved on this device. Sign in to place your order with delivery tracking.</p>
            <button
              onClick={() => navigate({ to: "/auth", search: { redirect: "/pharmacy/checkout" } as any })}
              className="bg-primary text-white py-2.5 px-5 rounded-xl font-bold"
            >
              Sign in
            </button>
          </div>
        </PageBody>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow="Pharmacy"
        title="Checkout"
        description="Enter your delivery details. Pay cash when you receive your order."
        breadcrumbs={[{ label: "Pharmacy", to: "/pharmacy" }, { label: "Checkout" }]}
      />
      <PageBody>
        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Delivery address</label>
              <textarea
                required
                rows={3}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="Flat, road, area, city, postcode"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Phone</label>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="01XXXXXXXXX"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase opacity-60">Notes (optional)</label>
              <input
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="mt-1 w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
                placeholder="Gate code, landmark…"
              />
            </div>
            <div className="bg-accent/40 rounded-xl p-4 text-sm">
              <div className="font-bold mb-1">Cash on Delivery</div>
              <div className="opacity-70 text-xs">Pay our delivery rider in cash when your order arrives. No card needed.</div>
            </div>
            {error && <div className="text-emergency text-sm">{error}</div>}
          </div>
          <aside className="bg-card border border-border rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="font-display font-bold text-lg mb-3">Your order</h2>
            <ul className="space-y-1 text-xs mb-3">
              {items.map((i) => (
                <li key={i.productId} className="flex justify-between">
                  <span className="truncate pr-2">{i.qty}× {i.name}</span>
                  <span>৳{(i.price * i.qty).toFixed(0)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-3 space-y-1 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>৳{totals.subtotal.toFixed(0)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{totals.delivery === 0 ? "Free" : `৳${totals.delivery}`}</span></div>
              <div className="flex justify-between text-base pt-2 border-t border-border"><span>Total</span><b className="text-primary">৳{totals.total.toFixed(0)}</b></div>
            </div>
            <button disabled={busy} className="mt-5 w-full bg-primary text-white font-bold py-3 rounded-xl disabled:opacity-50">
              {busy ? "Placing…" : "Place order (COD)"}
            </button>
          </aside>
        </form>
      </PageBody>
    </SiteShell>
  );
}
