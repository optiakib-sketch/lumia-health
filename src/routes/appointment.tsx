import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero, PageBody } from "@/components/layout/PageShell";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { listDoctors, getAvailableSlots, createAppointment } from "@/lib/appointment.functions";
import { departments } from "@/lib/data/hospital";
import { supabase } from "@/integrations/supabase/client";
import { CheckCircle2, Calendar, Clock, User, Video, Stethoscope, CreditCard } from "lucide-react";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: "Book Appointment — LuminaHealth" },
      { name: "description", content: "Pick a department, choose a specialist, select a date and time slot, and confirm your booking in 60 seconds." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({ mode: s.mode === "video" ? "video" : "in_person" }),
  component: Appointment,
});

const STEPS = ["Department", "Doctor", "Date & Time", "Your details", "Confirm"];

function Appointment() {
  const { mode: initialMode } = Route.useSearch();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"in_person" | "video">(initialMode);
  const [form, setForm] = useState({
    departmentSlug: "",
    doctorSlug: "",
    date: "",
    time: "",
    name: "",
    age: "",
    phone: "",
    email: "",
    problem: "",
    paymentMethod: "cash" as "cash" | "card" | "mobile",
  });
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [done, setDone] = useState<{ bookingCode: string; mode: string; id: string } | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setAuthed(!!data.user));
  }, []);

  const docFn = useServerFn(listDoctors);
  const slotFn = useServerFn(getAvailableSlots);
  const create = useServerFn(createAppointment);

  const { data: doctors = [] } = useQuery({
    queryKey: ["doctors", form.departmentSlug],
    queryFn: () => docFn({ data: { departmentSlug: form.departmentSlug || undefined } }),
    enabled: step >= 1,
  });

  const { data: slots = [] } = useQuery({
    queryKey: ["slots", form.doctorSlug, form.date],
    queryFn: () => slotFn({ data: { doctorSlug: form.doctorSlug, date: form.date } }),
    enabled: !!form.doctorSlug && !!form.date,
  });

  const dates = useMemo(() => {
    const arr: { iso: string; d: number; weekday: string; month: string }[] = [];
    for (let i = 0; i < 14; i++) {
      const dt = new Date();
      dt.setDate(dt.getDate() + i);
      arr.push({
        iso: dt.toISOString().slice(0, 10),
        d: dt.getDate(),
        weekday: dt.toLocaleDateString("en", { weekday: "short" }),
        month: dt.toLocaleDateString("en", { month: "short" }),
      });
    }
    return arr;
  }, []);

  function next() { setStep((s) => Math.min(s + 1, STEPS.length - 1)); }
  function back() { setStep((s) => Math.max(s - 1, 0)); }

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function confirm() {
    if (!authed) {
      navigate({ to: "/auth" });
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      const res = await create({
        data: {
          ...form,
          age: form.age ? Number(form.age) : undefined,
          mode,
          email: form.email || undefined,
        } as any,
      });
      setDone({ bookingCode: res.bookingCode, mode: res.mode, id: res.id });
    } catch (e: any) {
      setErr(e?.message || "Could not confirm");
    } finally { setBusy(false); }
  }

  const canProceed = [
    !!form.departmentSlug,
    !!form.doctorSlug,
    !!form.date && !!form.time,
    !!form.name && !!form.phone,
    true,
  ][step];

  if (done) {
    return (
      <SiteShell>
        <PageBody>
          <div className="max-w-md mx-auto bg-card border border-border rounded-3xl p-8 text-center">
            <CheckCircle2 className="size-14 text-primary mx-auto mb-3" />
            <h1 className="font-display text-2xl font-bold">Booking confirmed</h1>
            <p className="text-sm opacity-60 mt-1">{mode === "video" ? "Your video visit is scheduled." : "We've reserved your slot."}</p>
            <div className="mt-5 bg-accent/40 rounded-2xl p-4">
              <div className="text-xs opacity-60">Booking code</div>
              <div className="font-display text-2xl font-bold text-primary">{done.bookingCode}</div>
            </div>
            <div className="flex gap-2 mt-5">
              <Link to="/dashboard" className="flex-1 bg-primary text-white py-2.5 rounded-xl font-bold">Dashboard</Link>
              {done.mode === "video" ? (
                <Link to="/telemedicine" className="flex-1 bg-accent text-primary-dark py-2.5 rounded-xl font-bold">Prepare visit</Link>
              ) : (
                <Link to="/" className="flex-1 bg-accent text-primary-dark py-2.5 rounded-xl font-bold">Home</Link>
              )}
            </div>
          </div>
        </PageBody>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <PageHero
        eyebrow={mode === "video" ? "Video consultation" : "In-person visit"}
        title="Book your appointment"
        description="A few short steps. Cancel or reschedule anytime from your dashboard."
        breadcrumbs={[{ label: "Book Appointment" }]}
      />
      <PageBody>
        <div className="max-w-4xl mx-auto">
          {/* Step bar */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            {STEPS.map((s, i) => (
              <div key={s} className={`flex items-center gap-2 text-xs font-bold ${i <= step ? "text-primary" : "opacity-40"}`}>
                <span className={`size-7 grid place-items-center rounded-full ${i <= step ? "bg-primary text-white" : "bg-accent text-primary-dark"}`}>{i + 1}</span>
                {s}
                {i < STEPS.length - 1 && <span className="opacity-30">—</span>}
              </div>
            ))}
          </div>

          {/* Mode toggle */}
          <div className="flex gap-2 mb-6">
            <button onClick={() => setMode("in_person")} className={`flex-1 p-4 rounded-2xl border ${mode === "in_person" ? "border-primary bg-primary/5" : "border-border"}`}>
              <Stethoscope className="size-5 text-primary mb-1" />
              <div className="font-bold text-sm">In-person visit</div>
              <div className="text-xs opacity-60">At hospital</div>
            </button>
            <button onClick={() => setMode("video")} className={`flex-1 p-4 rounded-2xl border ${mode === "video" ? "border-primary bg-primary/5" : "border-border"}`}>
              <Video className="size-5 text-primary mb-1" />
              <div className="font-bold text-sm">Video visit</div>
              <div className="text-xs opacity-60">From anywhere</div>
            </button>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6 min-h-[360px]">
            {step === 0 && (
              <>
                <h2 className="font-display font-bold text-lg mb-4">Choose a department</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {departments.map((d) => (
                    <button
                      key={d.slug}
                      onClick={() => { setForm({ ...form, departmentSlug: d.slug, doctorSlug: "" }); next(); }}
                      className={`text-left p-4 rounded-2xl border ${form.departmentSlug === d.slug ? "border-primary bg-primary/5" : "border-border hover:border-primary"}`}
                    >
                      <div className="font-bold text-sm">{d.name}</div>
                      <div className="text-xs opacity-60 mt-1">{d.description}</div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="font-display font-bold text-lg mb-4">Pick a specialist</h2>
                {doctors.length === 0 && <div className="opacity-60 text-sm">No doctors in this department yet. <button onClick={() => setStep(0)} className="text-primary underline">Choose another</button></div>}
                <div className="grid sm:grid-cols-2 gap-3">
                  {doctors.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => { setForm({ ...form, doctorSlug: d.slug }); next(); }}
                      className={`text-left p-4 rounded-2xl border flex gap-3 ${form.doctorSlug === d.slug ? "border-primary bg-primary/5" : "border-border hover:border-primary"}`}
                    >
                      <div className="size-12 rounded-full bg-accent text-primary-dark grid place-items-center font-display font-bold">
                        {d.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-sm">{d.name}</div>
                        <div className="text-xs opacity-60">{d.specialization}</div>
                        <div className="text-xs mt-1 text-primary font-bold">৳{Number(d.consultation_fee).toFixed(0)} · {d.years_experience}y exp</div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2"><Calendar className="size-5 text-primary" /> Choose a date</h2>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {dates.map((d) => (
                    <button
                      key={d.iso}
                      onClick={() => setForm({ ...form, date: d.iso, time: "" })}
                      className={`shrink-0 w-16 p-3 rounded-2xl border text-center ${form.date === d.iso ? "border-primary bg-primary text-white" : "border-border"}`}
                    >
                      <div className="text-[10px] uppercase opacity-70">{d.weekday}</div>
                      <div className="font-display font-bold text-lg">{d.d}</div>
                      <div className="text-[10px] opacity-70">{d.month}</div>
                    </button>
                  ))}
                </div>

                {form.date && (
                  <>
                    <h2 className="font-display font-bold text-lg mt-6 mb-3 flex items-center gap-2"><Clock className="size-5 text-primary" /> Choose a time</h2>
                    {slots.length === 0 ? (
                      <div className="opacity-60 text-sm">No available slots that day. Try another date.</div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                        {slots.map((s: any) => (
                          <button
                            key={s.time}
                            disabled={!s.available}
                            onClick={() => setForm({ ...form, time: s.time })}
                            className={`p-2 rounded-xl text-xs font-bold border ${
                              !s.available ? "opacity-30 line-through" :
                              form.time === s.time ? "border-primary bg-primary text-white" : "border-border hover:border-primary"
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2"><User className="size-5 text-primary" /> Your details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Email (for confirmation)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <input placeholder="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                  <textarea placeholder="Briefly describe your problem (optional)" rows={3} value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} className="sm:col-span-2 bg-background border border-border rounded-xl px-3 py-2 text-sm" />
                </div>
                <div className="mt-6">
                  <div className="text-xs uppercase font-bold opacity-60 mb-2 flex items-center gap-1"><CreditCard className="size-4" /> Payment at visit</div>
                  <div className="flex gap-2 flex-wrap">
                    {(["cash", "card", "mobile"] as const).map((p) => (
                      <button key={p} onClick={() => setForm({ ...form, paymentMethod: p })} className={`px-4 py-2 rounded-full text-xs font-bold ${form.paymentMethod === p ? "bg-primary text-white" : "bg-accent text-primary-dark"}`}>
                        {p === "cash" ? "Cash" : p === "card" ? "Card" : "Mobile (bKash/Nagad)"}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="font-display font-bold text-lg mb-4">Confirm your booking</h2>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between"><dt className="opacity-60">Mode</dt><dd className="font-bold">{mode === "video" ? "Video" : "In-person"}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Department</dt><dd className="font-bold">{departments.find(d => d.slug === form.departmentSlug)?.name}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Doctor</dt><dd className="font-bold">{doctors.find((d: any) => d.slug === form.doctorSlug)?.name}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Date</dt><dd className="font-bold">{form.date}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Time</dt><dd className="font-bold">{form.time}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Patient</dt><dd className="font-bold">{form.name}</dd></div>
                  <div className="flex justify-between"><dt className="opacity-60">Phone</dt><dd className="font-bold">{form.phone}</dd></div>
                  {form.email && <div className="flex justify-between"><dt className="opacity-60">Email</dt><dd className="font-bold">{form.email}</dd></div>}
                  <div className="flex justify-between"><dt className="opacity-60">Payment</dt><dd className="font-bold capitalize">{form.paymentMethod}</dd></div>
                </dl>
                {authed === false && <div className="mt-4 bg-emergency/10 text-emergency text-xs p-3 rounded-xl">Please sign in to confirm. <Link to="/auth" className="underline font-bold">Sign in</Link></div>}
                {err && <div className="mt-3 text-emergency text-sm">{err}</div>}
              </>
            )}
          </div>

          <div className="flex justify-between mt-6">
            <button onClick={back} disabled={step === 0} className="px-5 py-2.5 rounded-full bg-accent text-primary-dark font-bold disabled:opacity-30">Back</button>
            {step < STEPS.length - 1 ? (
              <button onClick={next} disabled={!canProceed} className="px-5 py-2.5 rounded-full bg-primary text-white font-bold disabled:opacity-50">Next</button>
            ) : (
              <button onClick={confirm} disabled={busy} className="px-6 py-2.5 rounded-full bg-primary text-white font-bold disabled:opacity-50">{busy ? "Confirming…" : "Confirm booking"}</button>
            )}
          </div>
        </div>
      </PageBody>
    </SiteShell>
  );
}
