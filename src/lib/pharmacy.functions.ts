import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listProducts = createServerFn({ method: "GET" })
  .validator((d: { category?: string; q?: string } | undefined) => d ?? {})
  .handler(async ({ data }) => {
    const { createPublicSupabaseClient } = await import("./public-supabase.server");
    const sb = createPublicSupabaseClient();
    let q = sb.from("pharmacy_products").select("*").order("name").limit(200);
    if (data.category) q = q.eq("category", data.category);
    if (data.q) q = q.ilike("name", `%${data.q}%`);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

const PlaceOrderInput = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        qty: z.number().int().min(1).max(99),
      }),
    )
    .min(1)
    .max(50),
  address: z.string().min(5).max(500),
  phone: z.string().min(6).max(40),
  notes: z.string().max(500).optional(),
});

export const placeOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => PlaceOrderInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    // Re-fetch prices server-side; never trust client prices
    const ids = data.items.map((i) => i.productId);
    const { data: products, error: pErr } = await supabase
      .from("pharmacy_products")
      .select("id, name, price, requires_prescription")
      .in("id", ids);
    if (pErr) throw new Error(pErr.message);

    const lookup = new Map(products!.map((p) => [p.id, p]));
    let subtotal = 0;
    const items = data.items.map((i) => {
      const p = lookup.get(i.productId);
      if (!p) throw new Error("Product not available");
      subtotal += Number(p.price) * i.qty;
      return { ...i, name: p.name, unit_price: Number(p.price) };
    });

    const delivery = subtotal >= 500 ? 0 : 60;
    const total = subtotal + delivery;
    const code = "PH" + Math.random().toString(36).slice(2, 8).toUpperCase();

    const { data: order, error } = await supabase
      .from("pharmacy_orders")
      .insert({
        patient_id: userId,
        status: "confirmed",
        payment_status: "cod_pending",
        tracking_status: "received",
        subtotal,
        delivery_fee: delivery,
        total,
        address: data.address,
        phone: data.phone,
        notes: data.notes ?? null,
        order_code: code,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    const { error: itErr } = await supabase.from("pharmacy_order_items").insert(
      items.map((it) => ({
        order_id: order.id,
        product_id: it.productId,
        name: it.name,
        qty: it.qty,
        unit_price: it.unit_price,
      })),
    );
    if (itErr) throw new Error(itErr.message);

    return { id: order.id, code, total };
  });

export const listMyOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("pharmacy_orders")
      .select("*")
      .eq("patient_id", userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const getOrder = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const { data: order, error } = await supabase
      .from("pharmacy_orders")
      .select("*, pharmacy_order_items(*)")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return order;
  });
