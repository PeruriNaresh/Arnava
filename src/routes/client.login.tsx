import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, KeyRound, ArrowRight, Sparkles } from "lucide-react";
import { useClientAuth } from "@/hooks/useClientAuth";

export const Route = createFileRoute("/client/login")({
  head: () => ({ meta: [{ title: "Client Portal — Sign in" }, { name: "robots", content: "noindex" }] }),
  component: ClientLogin,
});

function ClientLogin() {
  const navigate = useNavigate();
  const { signIn, isAuthenticated, ready } = useClientAuth();
  const [email, setEmail] = useState("admin@velora.in");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ready && isAuthenticated) navigate({ to: "/client" });
  }, [ready, isAuthenticated, navigate]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn(email, password)) {
      setError("Invalid email or password.");
      return;
    }
    navigate({ to: "/client" });
  };

  return (
    <div className="grid min-h-screen place-items-center bg-primary-wash/40 px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-elegant">
        <div className="text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-hero shadow-glow"><Sparkles className="h-5 w-5 text-primary-foreground" /></span>
          <h1 className="mt-4 font-display text-3xl">Client Portal</h1>
          <p className="mt-1 text-sm text-muted-foreground">Staff sign-in for the Velora studio.</p>
        </div>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
            <div className="mt-1 flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 focus-within:border-primary">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="flex-1 bg-transparent text-sm outline-none" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
            <div className="mt-1 flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 focus-within:border-primary">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="flex-1 bg-transparent text-sm outline-none" placeholder="velora@2026" />
            </div>
          </div>
          {error && <p className="text-xs font-medium text-destructive">{error}</p>}
          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-hero py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">
            Sign in <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-center text-[11px] text-muted-foreground">Demo · admin@velora.in / velora@2026</p>
          <Link to="/" className="block text-center text-xs font-medium text-muted-foreground hover:text-foreground">← Back to website</Link>
        </form>
      </motion.div>
    </div>
  );
}