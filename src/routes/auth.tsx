import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Phone, KeyRound, ArrowRight, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";

type Search = { redirect?: string };

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    redirect: typeof s.redirect === "string" ? s.redirect : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in — Velora Events" },
      {
        name: "description",
        content:
          "Sign in with your mobile number to access your Velora dashboard and event builder.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();

  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [hint, setHint] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    const clean = mobile.replace(/\D/g, "");

    if (clean.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/auth/request-otp", {
        mobileNumber: clean,
      });

      setHint(response.data.message ?? "OTP sent successfully.");
      setStep("otp");
    } catch (err: any) {
      console.error(err.response.data)
      setError(
        err.response?.data?.message ??
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
    
  };

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.trim().length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/auth/verify-otp", {
        mobileNumber: mobile,
        otp: otp.trim(),
      });

      console.log(response.data.accessToken, response.data.refreshToken);
      localStorage.setItem(
        "accessToken",
        response.data.accessToken
      );

      localStorage.setItem(
        "refreshToken",
        response.data.refreshToken
      );

        switch (response.data.role) {

      case "SUPER_ADMIN":
          navigate({ to: "/client" });
          break;
      case "CUSTOMER":
          navigate({ to: "/customer" });
          break;
      default:
          navigate({ to: "/auth" });
}

    } catch (err: any) {
      console.error(err.response.data)
      setError(
        err.response?.data?.message ??
          "Incorrect OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <SiteLayout>
      <section className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full rounded-3xl border border-border bg-card p-8 shadow-elegant"
        >
          <div className="text-center">
            <span className="grid mx-auto h-12 w-12 place-items-center rounded-full bg-gradient-hero shadow-glow">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </span>

            <h1 className="mt-4 font-display text-3xl">
              Welcome to Velora
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              {step === "mobile"
                ? "Sign in with your mobile to plan your event."
                : `Enter the 6-digit code sent to +91 ${mobile}.`}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === "mobile" ? (
              <motion.form
                key="mobile"
                onSubmit={sendOtp}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="mt-8 space-y-4"
              >
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Mobile number
                </label>

                <div className="flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 focus-within:border-primary">
                  <Phone className="h-4 w-4 text-muted-foreground" />

                  <span className="text-sm text-muted-foreground">
                    +91
                  </span>

                  <input
                    autoFocus
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    placeholder="9876543210"
                    className="flex-1 bg-transparent text-sm outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-hero py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send OTP"}

                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="otp"
                onSubmit={verify}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="mt-8 space-y-4"
              >
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Verification code
                </label>

                <div className="flex items-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 focus-within:border-primary">
                  <KeyRound className="h-4 w-4 text-muted-foreground" />

                  <input
                    autoFocus
                    inputMode="numeric"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value.replace(/\D/g, "").slice(0, 6)
                      )
                    }
                    placeholder="6-digit OTP"
                    className="flex-1 bg-transparent text-sm tracking-[0.5em] outline-none"
                  />
                </div>

                {hint && (
                  <p className="text-xs text-muted-foreground">
                    {hint}
                  </p>
                )}

                {error && (
                  <p className="text-xs font-medium text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-hero py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify & continue"}

                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("mobile");
                    setOtp("");
                    setHint(null);
                    setError(null);
                  }}
                  className={cn(
                    "w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
                  )}
                >
                  Change mobile number
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-6 text-center text-[11px] text-muted-foreground">
            By continuing you agree to Velora's terms & privacy policy.
          </p>
        </motion.div>
      </section>
    </SiteLayout>
  );
}