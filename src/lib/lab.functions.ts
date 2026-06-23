import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { CreateReportInput, LabReportIdInput } from "./lab.schemas";

export const createLabReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => CreateReportInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { createLabReportRecord } = await import("./lab.server");
    return createLabReportRecord(supabase, userId, data);
  });

export const listMyLabReports = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { listLabReports } = await import("./lab.server");
    return listLabReports(supabase, userId);
  });

export const getLabReport = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => LabReportIdInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { getLabReportDetails } = await import("./lab.server");
    return getLabReportDetails(supabase, userId, data.id);
  });

export const analyzeLabReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((d: unknown) => LabReportIdInput.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const key = process.env.HEALTHHUB_API_KEY;
    if (!key) throw new Error("AI service unavailable");
    const { analyzeLabReportWithAi } = await import("./lab.server");
    return analyzeLabReportWithAi(supabase, data.id, key);
  });
