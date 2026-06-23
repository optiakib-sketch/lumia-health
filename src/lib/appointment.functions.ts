import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listDoctors = createServerFn({ method: "GET" })
  .validator((d: { departmentSlug?: string } | undefined) => d ?? {})
  .handler(async ({ data }) => {
    const { createPublicSupabaseClient } = await import("./public-supabase.server");
    const sb = createPublicSupabaseClient();
    let q = sb.from("doctors").select("*").eq("available", true).order("name");
    if (data.departmentSlug) q = q.eq("department_slug", data.departmentSlug);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    return rows ?? [];
  });

export const getDoctor = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const { createPublicSupabaseClient } = await import("./public-supabase.server");
    const sb = createPublicSupabaseClient();
    const { data: row, error } = await sb.from("doctors").select("*").eq("slug", data.slug).maybeSingle();
    if (error) throw new Error(error.message);
    return row;
  });

// Get all available slots for a doctor on a given date (YYYY-MM-DD)
export const getAvailableSlots = createServerFn({ method: "GET" })
  .validator((d: { doctorSlug: string; date: string }) =>
    z.object({ doctorSlug: z.string(), date: z.string() }).parse(d),
  )
  .handler(async ({ data }) => {
    const { createPublicSupabaseClient } = await import("./public-supabase.server");
    const sb = createPublicSupabaseClient();
    const { data: doctor } = await sb.from("doctors").select("id").eq("slug", data.doctorSlug).maybeSingle();
    if (!doctor) return [];

    const date = new Date(data.date + "T00:00:00Z");
    const weekday = date.getUTCDay();

    const { data: schedules } = await sb
      .from("doctor_schedules")
      .select("*")
      .eq("doctor_id", doctor.id)
      .eq("weekday", weekday);

    if (!schedules || schedules.length === 0) return [];

    // Build slots
    const slots: { time: string; label: string }[] = [];
    for (const sch of schedules) {
      const [sh, sm] = sch.start_time.split(":").map(Number);
      const [eh, em] = sch.end_time.split(":").map(Number);
      let mins = sh * 60 + sm;
      const endMins = eh * 60 + em;
      while (mins + sch.slot_minutes <= endMins) {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
        slots.push({
          time,
          label: new Date(`2000-01-01T${time}:00`).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          }),
        });
        mins += sch.slot_minutes;
      }
    }

    // Fetch existing appointments for that doctor on that date
    const dayStart = new Date(data.date + "T00:00:00Z").toISOString();
    const dayEnd = new Date(data.date + "T23:59:59Z").toISOString();
    const { data: taken } = await sb
      .from("appointments")
      .select("slot_at")
      .eq("doctor_slug", data.doctorSlug)
      .gte("slot_at", dayStart)
      .lte("slot_at", dayEnd)
      .neq("status", "cancelled");

    const takenTimes = new Set(
      (taken ?? []).map((a) => {
        const d = new Date(a.slot_at);
        return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
      }),
    );

    return slots.map((s) => ({ ...s, available: !takenTimes.has(s.time) }));
  });

const CreateAppointmentInput = z.object({
  departmentSlug: z.string().min(1),
  doctorSlug: z.string().min(1),
  date: z.string().min(8),
  time: z.string().min(4),
  name: z.string().min(1).max(120),
  phone: z.string().min(6).max(40),
  email: z.string().email().optional().or(z.literal("")),
  age: z.number().int().min(0).max(130).optional(),
  problem: z.string().max(1000).optional(),
  mode: z.enum(["in_person", "video"]).default("in_person"),
  paymentMethod: z.enum(["cash", "card", "mobile"]).default("cash"),
});

export const createAppointment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => CreateAppointmentInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const code = "LH" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const slotAt = new Date(`${data.date}T${data.time}:00Z`).toISOString();

    const { data: appt, error } = await supabase
      .from("appointments")
      .insert({
        patient_id: userId,
        department_slug: data.departmentSlug,
        doctor_slug: data.doctorSlug,
        slot_at: slotAt,
        mode: data.mode,
        status: "confirmed",
        patient_name: data.name,
        patient_phone: data.phone,
        patient_age: data.age ?? null,
        email: data.email || null,
        problem: data.problem || null,
        payment_method: data.paymentMethod,
        booking_code: code,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    // If video appointment, create a telemedicine visit row
    if (data.mode === "video") {
      const roomName = `lumina-${appt.id.slice(0, 8)}-${Math.random().toString(36).slice(2, 6)}`;
      await supabase.from("telemedicine_visits").insert({
        appointment_id: appt.id,
        patient_id: userId,
        doctor_slug: data.doctorSlug,
        room_name: roomName,
        status: "scheduled",
        scheduled_at: slotAt,
      });
    }

    return { id: appt.id, bookingCode: code, slotAt, mode: data.mode };
  });

export const listMyAppointments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .eq("patient_id", userId)
      .order("slot_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });
