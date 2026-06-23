import { z } from "zod";

export const ValueInput = z.object({
  marker: z.string().min(1).max(100),
  value: z.number(),
  unit: z.string().max(30).optional().or(z.literal("")),
  reference_low: z.number().optional().nullable(),
  reference_high: z.number().optional().nullable(),
});

export const CreateReportInput = z.object({
  title: z.string().min(1).max(200),
  report_date: z.string().min(8),
  lab_name: z.string().max(200).optional(),
  file_url: z.string().max(500).optional(),
  values: z.array(ValueInput).max(50).default([]),
});

export const LabReportIdInput = z.object({ id: z.string().uuid() });

export type CreateReportData = z.infer<typeof CreateReportInput>;