import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const listMyVisits = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("telemedicine_visits")
      .select("*")
      .eq("patient_id", userId)
      .order("scheduled_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const getVisit = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: { id: string }) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const { data: row, error } = await supabase
      .from("telemedicine_visits")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return row;
  });

const IntakeInput = z.object({
  id: z.string().uuid(),
  symptoms: z.array(z.string()).max(20),
  duration: z.string().max(200),
  severity: z.number().int().min(1).max(10),
  allergies: z.string().max(500).optional(),
  currentMeds: z.string().max(500).optional(),
  notes: z.string().max(1000).optional(),
});

export const saveIntake = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => IntakeInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const { id, ...questionnaire } = data;
    const { error } = await supabase
      .from("telemedicine_visits")
      .update({ questionnaire, status: "intake_complete" })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const PrescriptionInput = z.object({
  id: z.string().uuid(),
  diagnosis: z.string().min(1).max(1000),
  medications: z
    .array(
      z.object({
        name: z.string().min(1).max(200),
        dosage: z.string().max(200),
        frequency: z.string().max(200),
        duration: z.string().max(100),
      }),
    )
    .min(1)
    .max(20),
  advice: z.string().max(2000).optional(),
  followUp: z.string().max(200).optional(),
});

export const savePrescription = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => PrescriptionInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const { id, ...prescription } = data;
    const { error } = await supabase
      .from("telemedicine_visits")
      .update({
        prescription,
        status: "completed",
        ended_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
