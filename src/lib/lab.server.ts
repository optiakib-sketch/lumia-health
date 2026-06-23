import { generateText } from "ai";
import { createHealthHubAiGatewayProvider } from "./ai-gateway.server";
import type { CreateReportData } from "./lab.schemas";

function statusOf(v: number, lo?: number | null, hi?: number | null) {
  if (lo != null && v < lo) return "low";
  if (hi != null && v > hi) return "high";
  return "normal";
}

export async function createLabReportRecord(supabase: any, userId: string, data: CreateReportData) {
  const { data: report, error } = await supabase
    .from("lab_reports")
    .insert({
      patient_id: userId,
      title: data.title,
      report_date: data.report_date,
      lab_name: data.lab_name ?? null,
      file_url: data.file_url ?? null,
    })
    .select()
    .single();
  if (error) throw new Error(error.message);

  if (data.values.length) {
    await supabase.from("lab_values").insert(
      data.values.map((v) => ({
        report_id: report.id,
        marker: v.marker,
        value: v.value,
        unit: v.unit || null,
        reference_low: v.reference_low ?? null,
        reference_high: v.reference_high ?? null,
        status: statusOf(v.value, v.reference_low, v.reference_high),
      })),
    );
  }

  return { id: report.id };
}

export async function listLabReports(supabase: any, userId: string) {
  const { data, error } = await supabase
    .from("lab_reports")
    .select("*, lab_values(*)")
    .eq("patient_id", userId)
    .order("report_date", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getLabReportDetails(supabase: any, userId: string, id: string) {
  const { data: report, error } = await supabase
    .from("lab_reports")
    .select("*, lab_values(*)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);

  const { data: history } = await supabase
    .from("lab_values")
    .select("marker, value, unit, status, lab_reports!inner(report_date, patient_id)")
    .eq("lab_reports.patient_id", userId)
    .order("lab_reports(report_date)" as any, { ascending: true });

  return { report, history: history ?? [] };
}

export async function analyzeLabReportWithAi(supabase: any, id: string, healthHubApiKey: string) {
  const { data: report, error } = await supabase
    .from("lab_reports")
    .select("*, lab_values(*)")
    .eq("id", id)
    .maybeSingle();
  if (error || !report) throw new Error(error?.message || "Report not found");

  const valuesText = (report.lab_values as any[])
    .map(
      (v) =>
        `- ${v.marker}: ${v.value}${v.unit ? " " + v.unit : ""} ` +
        `(ref ${v.reference_low ?? "?"}–${v.reference_high ?? "?"}, status: ${v.status})`,
    )
    .join("\n");

  const gateway = createHealthHubAiGatewayProvider(healthHubApiKey);
  const prompt = `You are a patient-friendly medical educator. A patient has uploaded a lab report titled "${report.title}" dated ${report.report_date}.
Their values:
${valuesText || "(no structured values provided)"}

Write a SHORT plain-English explanation (max 250 words) covering:
1. A one-sentence summary of what these tests measure.
2. Which values are outside the normal range, and what that commonly means in everyday language (not a diagnosis).
3. 2-3 questions the patient should ask their doctor.
4. A clear disclaimer that this is not medical advice.

Use simple words. Avoid jargon. Use short paragraphs and bullet points where helpful.`;

  const { text } = await generateText({
    model: gateway("google/gemini-3-flash-preview"),
    prompt,
  });

  const summaryFirst = text.split("\n").find((l) => l.trim().length > 20)?.slice(0, 280) ?? "";
  await supabase
    .from("lab_reports")
    .update({ ai_explanation: text, ai_summary: summaryFirst, ai_status: "ready" })
    .eq("id", id);

  return { explanation: text, summary: summaryFirst };
}