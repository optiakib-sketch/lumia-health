import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageBody } from "@/components/layout/PageShell";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Calendar, FileText, Pill, FlaskConical, CreditCard, Bell, User as UserIcon, LogOut, QrCode } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Patient Dashboard — LuminaHealth" }] }),
  component: Dashboard,
});

function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [loading, user, navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  if (loading) return <SiteShell><PageBody><div className="text-center py-20 opacity-60">Loading…</div></PageBody></SiteShell>;
  if (!user) return null;

  const name = (user.user_metadata?.full_name as string) || user.email?.split("@")[0] || "Patient";

  return (
    <SiteShell>
      <PageBody>
        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="space-y-2">
            <div className="bg-card border border-border rounded-2xl p-5 text-center">
              <div className="size-16 rounded-full bg-primary text-white grid place-items-center font-display font-bold text-xl mx-auto">
                {name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
              </div>
              <div className="font-bold mt-3">{name}</div>
              <div className="text-xs opacity-60 truncate">{user.email}</div>
              <div className="mt-3 inline-flex items-center gap-1 text-[10px] bg-accent text-primary-dark px-2 py-1 rounded-full font-bold uppercase">
                <QrCode className="size-3" /> Patient ID
              </div>
            </div>
            {[
              { i: Calendar, t: "Appointments" },
              { i: FileText, t: "Medical Records" },
              { i: Pill, t: "Prescriptions" },
              { i: FlaskConical, t: "Lab Reports" },
              { i: CreditCard, t: "Billing" },
              { i: Bell, t: "Notifications" },
              { i: UserIcon, t: "Profile" },
            ].map((m) => (
              <button key={m.t} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-accent text-left">
                <m.i className="size-4 text-primary" /> {m.t}
              </button>
            ))}
            <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-emergency/10 text-emergency text-left">
              <LogOut className="size-4" /> Sign out
            </button>
          </aside>

          <main className="space-y-6">
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-3xl p-8">
              <div className="text-xs uppercase tracking-widest opacity-80">Welcome back</div>
              <h1 className="font-display text-3xl font-bold mt-1">Hello, {name.split(" ")[0]}</h1>
              <p className="text-sm opacity-90 mt-2">You have no upcoming appointments. Book a consultation in 60 seconds.</p>
              <Link to="/appointment" className="mt-4 inline-block bg-white text-primary-dark px-5 py-2.5 rounded-full font-bold text-sm">Book appointment</Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { i: Calendar, t: "Upcoming appointments", n: 0, d: "Schedule your next visit" },
                { i: FlaskConical, t: "Lab reports", n: 0, d: "All reports appear here" },
                { i: Pill, t: "Active prescriptions", n: 0, d: "From your doctor visits" },
                { i: CreditCard, t: "Pending bills", n: 0, d: "Clear payments online" },
              ].map((c) => (
                <div key={c.t} className="bg-card border border-border rounded-2xl p-5">
                  <c.i className="size-5 text-primary mb-2" />
                  <div className="text-3xl font-display font-bold">{c.n}</div>
                  <div className="font-bold text-sm mt-1">{c.t}</div>
                  <div className="text-xs opacity-60 mt-0.5">{c.d}</div>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold">Quick actions</h2>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                <Link to="/appointment" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <Calendar className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">Book appointment</div>
                </Link>
                <Link to="/telemedicine" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <FileText className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">Video consult</div>
                </Link>
                <Link to="/pharmacy" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <Pill className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">Order medicine</div>
                </Link>
                <Link to="/pharmacy/orders" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <Pill className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">My orders</div>
                </Link>
                <Link to="/lab-reports" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <FlaskConical className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">Lab reports</div>
                </Link>
                <Link to="/lab-reports/upload" className="bg-accent/40 rounded-xl p-4 hover:bg-accent transition-colors">
                  <FlaskConical className="size-5 text-primary mb-2" />
                  <div className="font-bold text-sm">Upload report</div>
                </Link>
              </div>
            </div>
          </main>
        </div>
      </PageBody>
    </SiteShell>
  );
}
