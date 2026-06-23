import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Lock, User } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Patient Login — LuminaHealth" },
      { name: "description", content: "Sign in to access your appointments, lab reports, and prescriptions." },
    ],
  }),
  component: Auth,
});

function Auth() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handle() {
    setErr(null); setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: name }, emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        navigate({ to: "/dashboard" });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/dashboard" });
      }
    } catch (e: unknown) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteShell>
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="bg-card border border-border rounded-3xl p-8">
          <div className="text-center mb-6">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-white font-display font-bold">L</span>
              <span className="font-display font-bold text-xl">LuminaHealth</span>
            </Link>
            <h1 className="mt-5 font-display text-2xl font-bold">{mode === "login" ? "Patient login" : "Create account"}</h1>
            <p className="text-sm opacity-60 mt-1">{mode === "login" ? "Access your appointments and records" : "Join LuminaHealth — it's free"}</p>
          </div>

          <div className="space-y-3">
            {mode === "signup" && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 opacity-50" />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 opacity-50" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 opacity-50" />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full pl-10 pr-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:border-primary text-sm" />
            </div>
            {err && <div className="text-xs bg-emergency/10 text-emergency p-3 rounded-lg">{err}</div>}
            <button onClick={handle} disabled={loading} className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl font-bold disabled:opacity-50 transition-colors">
              {loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
            </button>
          </div>

          <div className="mt-5 text-center text-sm">
            {mode === "login" ? (
              <>New patient? <button onClick={() => setMode("signup")} className="text-primary font-bold">Create account</button></>
            ) : (
              <>Already a patient? <button onClick={() => setMode("login")} className="text-primary font-bold">Sign in</button></>
            )}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
