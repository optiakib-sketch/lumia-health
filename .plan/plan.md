
# Phase 2 — Clinical & Commerce Build

Four feature areas, sequenced so each phase ships something usable end-to-end. HealthHub Cloud is on, Stripe will be enabled built-in, Jitsi is iframe (no key), HealthHub Emails for email, Gemini via HealthHub AI Gateway for the lab explainer.

## Phase 2A — Database foundation (single migration)

New tables, all with RLS + GRANTs:

- `doctors` (slug, name, department_slug, specialization, bio, photo_url, consultation_fee, languages, years_experience) — public read.
- `doctor_schedules` (doctor_id, weekday, start_time, end_time, slot_minutes, mode) — public read.
- `pharmacy_products` (slug, name, brand, category, price, stock, requires_prescription, image_url, description) — public read.
- `pharmacy_orders` (patient_id, status, subtotal, delivery_fee, total, address, phone, payment_status, stripe_session_id, tracking_status, created_at) — patient/staff RLS.
- `pharmacy_order_items` (order_id, product_id, name, qty, unit_price) — derived from order.
- `lab_reports` (patient_id, title, report_date, file_url, ai_summary, ai_explanation) — patient/staff RLS.
- `lab_values` (report_id, marker, value numeric, unit, reference_low, reference_high, status) — for trend charts.
- `telemedicine_visits` (appointment_id, patient_id, doctor_slug, room_name, status, started_at, ended_at, questionnaire jsonb, prescription jsonb) — patient/doctor/staff RLS.
- Extend `appointments` with `email`, `confirmation_sent_at`, `reminder_sent_at` if missing.

Seed: 12 doctors across departments, 24 pharmacy products, schedules for each doctor.

Storage buckets: `lab-reports` (private), `prescriptions` (private), `pharmacy-images` (public).

## Phase 2B — Appointment booking (full flow)

- New wizard: department → doctor cards (filtered) → calendar (next 14 days) → time slots derived from `doctor_schedules` minus booked `appointments` → patient info → confirm.
- Server fn `getAvailableSlots(doctorSlug, date)` — public read of schedule, joined with booked slots.
- Server fn `createAppointment` (auth required) — inserts row, generates booking code, calls HealthHub Emails template `appointment-confirmation` with date/doctor/code.
- Scaffold email infra + one template.

## Phase 2C — Pharmacy cart + Stripe checkout + tracking

- Enable Stripe built-in payments. Create products via `batch_create_product` after enable.
- Cart state in `zustand` store (persisted to localStorage).
- `/pharmacy` lists products with add-to-cart; `/pharmacy/cart` shows line items; `/pharmacy/checkout` collects address.
- Server fn `createPharmacyCheckout` (auth) → creates Stripe session with HealthHub's managed flow, persists `pharmacy_orders` row pending.
- Webhook route `/api/public/stripe-webhook` verifies signature, marks order paid.
- Order tracking page `/dashboard/orders` + `/dashboard/orders/$id` with status timeline (pending → paid → packed → shipped → delivered).
- Order confirmation email on payment success.

## Phase 2D — Telemedicine

- `/telemedicine/book` (re-uses appointment wizard with mode=video).
- Pre-visit questionnaire page `/telemedicine/visit/$id/intake` — symptom checklist, duration, allergies, current meds → saves to `telemedicine_visits.questionnaire`.
- Visit room `/telemedicine/visit/$id/room` — embeds Jitsi iframe (`https://meet.jit.si/<room_name>`) with the patient name pre-filled; room name = `lumina-<visit_id>`.
- Post-visit prescription form (doctor view at `/_authenticated/doctor/visits/$id`) — diagnosis + meds list → saves to `telemedicine_visits.prescription`, generates printable view.
- Patient view of past visits with prescription download.

## Phase 2E — Lab reports + AI explainer + trends

- `/dashboard/lab-reports` lists patient reports; `/dashboard/lab-reports/upload` accepts PDF/image (Storage), captures structured values via small form (marker, value, unit, ref range).
- Server fn `analyzeLabReport(reportId)` (auth) → loads values + file URL → calls Gemini via HealthHub AI Gateway with system prompt: "Explain in simple Bangla/English plain language, flag values outside ranges, suggest lifestyle questions for the doctor." → writes `ai_summary` + `ai_explanation`.
- `/dashboard/lab-reports/$id` shows: original file link, AI plain-language explanation, status badges per value, trend line chart per marker across all the patient's reports (using Recharts, already in stack).

## Out of scope (still — saved for Phase 3)

- Real SMS, doctor/admin dashboards beyond the prescription form, Stripe Connect/payouts, pharmacy inventory reorder, multi-language AI output toggle, OCR of uploaded PDFs (we use structured input + the file as reference).

## Technical notes

- All server fns in `src/lib/*.functions.ts`; admin client only inside handlers via dynamic import.
- Stripe enable happens via `enable_stripe_payments` tool — this requires a brief user form (email/business).
- HealthHub Emails domain may need user setup; if `check_email_domain_status` shows no domain, I'll surface the email setup dialog and continue.
- Jitsi requires no backend; the iframe handles SFU.
- AI calls use `google/gemini-3-flash-preview` by default; `HEALTHHUB_API_KEY` already present.

## Build order in this turn

I will execute 2A (migration + seeds) and 2B (appointment + email scaffold) immediately after approval. Then 2C requires the Stripe enable form, then 2D, then 2E. Each phase a separate batch so you can test in between.
