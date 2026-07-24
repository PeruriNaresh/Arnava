import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { X, Check, Send } from "lucide-react";
import { useBookings, type Booking } from "@/lib/bookings-store";
import { categories, vijayawadaVenues, formatINR } from "@/lib/velora-data";

type Prefill = Partial<Omit<Booking, "id" | "createdAt" | "status">>;

export function BookingDialog({
  open,
  onClose,
  prefill,
  title = "Confirm your booking",
}: {
  open: boolean;
  onClose: () => void;
  prefill?: Prefill;
  title?: string;
}) {
  const { add } = useBookings();
  const [done, setDone] = useState<Booking | null>(null);
  const [form, setForm] = useState({
    client: prefill?.client ?? "",
    phone: prefill?.phone ?? "",
    email: prefill?.email ?? "",
    type: prefill?.type ?? categories[0].name,
    date: prefill?.date ?? "",
    venue: prefill?.venue ?? vijayawadaVenues[0].name,
    guests: prefill?.guests ?? 150,
    amount: prefill?.amount ?? 0,
    notes: prefill?.notes ?? "",
  });

  useEffect(() => {
    if (open) {
      setDone(null);
      setForm((f) => ({
        ...f,
        type: prefill?.type ?? f.type,
        date: prefill?.date ?? f.date,
        venue: prefill?.venue ?? f.venue,
        guests: prefill?.guests ?? f.guests,
        amount: prefill?.amount ?? f.amount,
        notes: prefill?.notes ?? f.notes,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = add({ ...form, status: "Pending" });
    setDone(created);
  };

  const sendWhatsApp = () => {
    if (!done) return;
    const msg = encodeURIComponent(
      `New booking from Velora\n\nID: ${done.id}\nClient: ${done.client}\nPhone: ${done.phone}\nType: ${done.type}\nDate: ${done.date}\nVenue: ${done.venue}\nGuests: ${done.guests}\nEstimate: ${formatINR(done.amount)}\n\n${done.notes ?? ""}`,
    );
    window.open(`https://wa.me/916309767496?text=${msg}`, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-card shadow-elegant"
          >
            <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-muted text-muted-foreground hover:bg-accent">
              <X className="h-4 w-4" />
            </button>
            {done ? (
              <div className="grid place-items-center gap-3 p-10 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-primary-tint text-primary-deep"><Check className="h-6 w-6" /></div>
                <h3 className="font-display text-2xl">Booking {done.id} reserved.</h3>
                <p className="max-w-sm text-sm text-muted-foreground">A planner will confirm details within one business day. You can also notify our concierge instantly on WhatsApp.</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={sendWhatsApp} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:scale-105 transition-transform">
                    Notify on WhatsApp <Send className="h-4 w-4" />
                  </button>
                  <button onClick={onClose} className="rounded-full bg-muted px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent">Close</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="max-h-[85vh] overflow-y-auto p-8">
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Reserve your date — our team confirms within a business day.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" required value={form.client} onChange={(v) => setForm({ ...form, client: v })} />
                  <Field label="Phone / WhatsApp" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="+91 98765 43210" />
                  <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} className="sm:col-span-2" />
                  <Select label="Event type" value={form.type} onChange={(v) => setForm({ ...form, type: v })}>
                    {categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                  </Select>
                  <Field label="Event date" type="date" required value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
                  <Select label="Venue" value={form.venue} onChange={(v) => setForm({ ...form, venue: v })} className="sm:col-span-2">
                    {vijayawadaVenues.map((v) => <option key={v.id} value={v.name}>{v.name} — {v.area}</option>)}
                  </Select>
                  <Field label="Guests" type="number" value={String(form.guests)} onChange={(v) => setForm({ ...form, guests: Number(v) || 0 })} />
                  <Field label="Indicative amount (₹)" type="number" value={String(form.amount)} onChange={(v) => setForm({ ...form, amount: Number(v) || 0 })} />
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</label>
                    <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-primary-wash p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Estimate</span>
                    <span className="font-display text-2xl">{formatINR(form.amount)}</span>
                  </div>
                </div>
                <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-hero px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
                  Reserve booking <Check className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, value, onChange, className = "", ...props }: { label: string; value: string; onChange: (v: string) => void; className?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input {...props} value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
    </div>
  );
}

function Select({ label, value, onChange, children, className = "" }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary">
        {children}
      </select>
    </div>
  );
}