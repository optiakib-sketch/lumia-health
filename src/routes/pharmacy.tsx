import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listProducts } from "@/lib/pharmacy.functions";
import { useCart, cartTotals } from "@/lib/cart";
import { Search, ShoppingCart, Pill, Truck, Trash2, Plus, Minus } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/pharmacy")({
  head: () => ({
    meta: [
      { title: "Pharmacy — LuminaHealth" },
      { name: "description", content: "Order medicines online with 4-hour Dhaka home delivery. Cash on delivery available." },
    ],
  }),
  component: Pharmacy,
});

const CATEGORIES = ["All", "Pain Relief", "Vitamins", "Digestive", "Allergy", "Cold & Flu", "Antibiotic", "Heart", "Diabetes", "Personal Care", "Devices"];

function Pharmacy() {
  const list = useServerFn(listProducts);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => list({ data: {} }),
  });

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (!q || p.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [products, cat, q],
  );

  const items = useCart((s) => s.items);
  const add = useCart((s) => s.add);
  const totals = cartTotals(items);

  return (
    <SiteShell>
      <PageHero
        eyebrow="Online Pharmacy"
        title="Order medicines online"
        description="Browse, add to cart, and get home delivery within 4 hours in Dhaka. Pay cash on delivery."
        breadcrumbs={[{ label: "Pharmacy" }]}
      />
      <PageBody>
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-2.5 flex-1 min-w-[260px]">
            <Search className="size-5 opacity-50" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search medicine name…"
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
          <Link
            to="/pharmacy/cart"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-primary-dark transition-colors"
          >
            <ShoppingCart className="size-4" /> Cart ({totals.count}) · ৳{totals.total}
          </Link>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors ${
                cat === c ? "bg-primary text-white" : "bg-accent text-primary-dark hover:bg-accent/70"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="text-center py-16 opacity-60">Loading medicines…</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((p) => (
              <div key={p.id} className="bg-card border border-border rounded-2xl p-4 flex flex-col">
                <div className="aspect-square bg-accent/30 rounded-xl grid place-items-center mb-3 text-3xl">
                  <Pill className="size-10 text-primary" />
                </div>
                <div className="font-bold text-sm leading-tight">{p.name}</div>
                <div className="text-xs opacity-60 mt-0.5">{p.brand} · {p.category}</div>
                {p.requires_prescription && (
                  <div className="text-[10px] inline-block bg-emergency/10 text-emergency px-1.5 py-0.5 rounded-full font-bold mt-1 w-fit">
                    Rx required
                  </div>
                )}
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <span className="font-bold text-primary">৳{Number(p.price).toFixed(0)}</span>
                  <button
                    onClick={() =>
                      add({
                        productId: p.id,
                        slug: p.slug,
                        name: p.name,
                        price: Number(p.price),
                        requiresRx: p.requires_prescription,
                      })
                    }
                    className="text-xs bg-accent text-primary-dark px-3 py-1.5 rounded-full font-bold hover:bg-primary hover:text-white transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-16 opacity-60">No medicines match.</div>
            )}
          </div>
        )}

        <div className="grid sm:grid-cols-3 gap-3 mt-10">
          <div className="bg-accent/30 rounded-2xl p-4 flex items-center gap-3">
            <Truck className="size-5 text-primary" />
            <div className="text-xs"><b>Free delivery</b> on orders ৳500+</div>
          </div>
          <div className="bg-accent/30 rounded-2xl p-4 flex items-center gap-3">
            <Pill className="size-5 text-primary" />
            <div className="text-xs"><b>Verified medicines</b> sourced from licensed depots</div>
          </div>
          <div className="bg-accent/30 rounded-2xl p-4 flex items-center gap-3">
            <ShoppingCart className="size-5 text-primary" />
            <div className="text-xs"><b>Cash on delivery</b> — pay when you receive</div>
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}

// Re-export shared sub-components for cart line items (used in cart.tsx too)
export function QtyControl({ qty, onMinus, onPlus, onRemove }: { qty: number; onMinus: () => void; onPlus: () => void; onRemove: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <button onClick={onMinus} className="size-7 grid place-items-center rounded-full bg-accent text-primary-dark hover:bg-primary hover:text-white"><Minus className="size-3" /></button>
      <span className="text-sm font-bold w-6 text-center">{qty}</span>
      <button onClick={onPlus} className="size-7 grid place-items-center rounded-full bg-accent text-primary-dark hover:bg-primary hover:text-white"><Plus className="size-3" /></button>
      <button onClick={onRemove} className="size-7 grid place-items-center rounded-full bg-emergency/10 text-emergency hover:bg-emergency hover:text-white ml-2"><Trash2 className="size-3" /></button>
    </div>
  );
}
