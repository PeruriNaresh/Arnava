import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Sign in — Velora Events" }, { name: "description", content: "Client login for Velora Events." }],
  }),
  component: Login,
});

function Login() {
  return (
    <SiteLayout>
      <section className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full rounded-3xl border border-border bg-card p-8 shadow-elegant">
          <div className="text-center">
            <span className="grid mx-auto h-12 w-12 place-items-center rounded-full bg-gradient-hero shadow-glow"><span className="font-display text-lg text-primary-foreground">V</span></span>
            <h1 className="mt-4 font-display text-3xl">Welcome back</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to your Velora client portal.</p>
          </div>
          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
              <input type="email" placeholder="you@studio.com" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
              <input type="password" placeholder="••••••••" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <Link to="/customer" className="block w-full rounded-full bg-gradient-hero py-3 text-center text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]">Sign in</Link>
          </form>
          <p className="mt-6 text-center text-xs text-muted-foreground">New to Velora? <Link to="/contact" className="font-medium text-primary-deep hover:underline">Request access</Link></p>
        </motion.div>
      </section>
    </SiteLayout>
  );
}