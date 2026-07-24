import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { LayoutDashboard, Inbox, Users, Calendar, Truck, Images, Wallet, BarChart3, UserCog, Settings, LogOut, Plus, Trash2, Search, MapPin, Phone, Mail, Star, Upload, History, ChevronLeft, ChevronRight, Menu, X, StickyNote, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { useClientAuth } from "@/hooks/useClientAuth";
import { useBookings, type Booking } from "@/lib/bookings-store";
import { useVendors } from "@/lib/vendors-store";
import { useLeads, type Lead } from "@/lib/leads-store";
import { useGallery, type GalleryItem } from "@/lib/gallery-store";
import { locations, findLocation } from "@/data/locations";
import { useLoginHistory } from "@/lib/login-history";
import { useNotes, type BookingNote } from "@/lib/notes-store";
import { formatINR } from "@/lib/velora-data";

export const Route = createFileRoute("/client/")({
  head: () => ({ meta: [{ title: "Client Portal — Velora Events" }, { name: "robots", content: "noindex" }] }),
  component: ClientPortal,
});

type Tab = "dashboard" | "leads" | "customers" | "logins" | "bookings" | "notes" | "vendors" | "gallery" | "payments" | "reports" | "employees" | "settings";

const nav: { tab: Tab; label: string; icon: any }[] = [
  { tab: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { tab: "leads", label: "Leads", icon: Inbox },
  { tab: "customers", label: "Customers", icon: Users },
  { tab: "logins", label: "Login History", icon: History },
  { tab: "bookings", label: "Bookings", icon: Calendar },
  { tab: "notes", label: "Event Notes", icon: StickyNote },
  { tab: "vendors", label: "Vendors", icon: Truck },
  { tab: "gallery", label: "Gallery", icon: Images },
  { tab: "payments", label: "Payments", icon: Wallet },
  { tab: "reports", label: "Reports", icon: BarChart3 },
  { tab: "employees", label: "Employees", icon: UserCog },
  { tab: "settings", label: "Settings", icon: Settings },
];

function ClientPortal() {
  const navigate = useNavigate();
  const { user, ready, isAuthenticated, signOut } = useClientAuth();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (ready && !isAuthenticated) navigate({ to: "/client/login" });
  }, [ready, isAuthenticated, navigate]);

  if (!ready || !isAuthenticated) return <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">Checking session…</div>;

  return (
    <div className="min-h-screen bg-primary-wash/40">
      <div className="grid min-h-screen lg:grid-cols-[240px_1fr]">
        <aside className="hidden border-r border-border bg-card lg:flex lg:flex-col">
          <Link to="/" className="flex items-center gap-2 px-6 py-5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-hero shadow-glow"><span className="font-display text-base font-semibold text-primary-foreground">V</span></span>
            <div>
              <div className="font-display text-lg font-semibold leading-none">Velora</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">Client Portal</div>
            </div>
          </Link>
          <nav className="flex-1 space-y-1 px-3 py-2">
            {nav.map((n) => (
              <button key={n.tab} onClick={() => setTab(n.tab)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", tab === n.tab ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
                <n.icon className="h-4 w-4" />{n.label}
              </button>
            ))}
          </nav>
          <div className="m-3 rounded-2xl border border-border bg-background p-4">
            <div className="text-xs text-muted-foreground">Signed in as</div>
            <div className="mt-0.5 truncate font-medium text-sm">{user?.name}</div>
            <div className="truncate text-[11px] text-muted-foreground">{user?.email} · {user?.role}</div>
            <button onClick={() => { signOut(); navigate({ to: "/client/login" }); }} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border py-2 text-xs font-medium hover:bg-muted"><LogOut className="h-3.5 w-3.5" /> Sign out</button>
          </div>
        </aside>
        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Mobile top bar */}
          <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-hero shadow-glow"><span className="font-display text-base font-semibold text-primary-foreground">V</span></span>
              <span className="font-display text-base font-semibold">Velora <span className="text-xs font-normal text-muted-foreground">· Client</span></span>
            </Link>
            <button onClick={() => setMobileOpen(true)} className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><Menu className="h-4 w-4" /></button>
          </div>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/40 lg:hidden" onClick={() => setMobileOpen(false)}>
                <motion.aside
                  initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full w-72 flex-col bg-card shadow-elegant"
                >
                  <div className="flex items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-hero shadow-glow"><span className="font-display text-base font-semibold text-primary-foreground">V</span></span>
                      <div>
                        <div className="font-display text-base font-semibold leading-none">Velora</div>
                        <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">Client Portal</div>
                      </div>
                    </div>
                    <button onClick={() => setMobileOpen(false)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-muted"><X className="h-4 w-4" /></button>
                  </div>
                  <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
                    {nav.map((n) => (
                      <button key={n.tab} onClick={() => { setTab(n.tab); setMobileOpen(false); }} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", tab === n.tab ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
                        <n.icon className="h-4 w-4" />{n.label}
                      </button>
                    ))}
                  </nav>
                  <div className="m-3 rounded-2xl border border-border bg-background p-4">
                    <div className="text-xs text-muted-foreground">Signed in as</div>
                    <div className="mt-0.5 truncate font-medium text-sm">{user?.name}</div>
                    <button onClick={() => { signOut(); navigate({ to: "/client/login" }); }} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-border py-2 text-xs font-medium hover:bg-muted"><LogOut className="h-3.5 w-3.5" /> Sign out</button>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              {tab === "dashboard" && <DashboardView />}
              {tab === "leads" && <LeadsView />}
              {tab === "customers" && <CustomersView />}
              {tab === "logins" && <LoginHistoryView />}
              {tab === "bookings" && <BookingsView />}
              {tab === "notes" && <NotesView />}
              {tab === "vendors" && <VendorsView />}
              {tab === "gallery" && <GalleryView />}
              {tab === "payments" && <PaymentsView />}
              {tab === "reports" && <ReportsView />}
              {tab === "employees" && <EmployeesView />}
              {tab === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function Header({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function KPI({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-3xl">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function DashboardView() {
  const { bookings } = useBookings();
  const { leads } = useLeads();
  const { vendors } = useVendors();
  const total = bookings.reduce((s, b) => s + b.amount, 0);
  const paid = bookings.filter((b) => b.paymentStatus === "Paid").reduce((s, b) => s + b.amount, 0);
  return (
    <>
      <Header title="Studio Overview" sub="Live activity across leads, bookings and vendors." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KPI label="Open Leads" value={String(leads.filter((l) => l.status !== "Converted" && l.status !== "Lost").length)} sub={`${leads.length} total leads`} />
        <KPI label="Active Bookings" value={String(bookings.filter((b) => b.status !== "Completed").length)} sub={`${bookings.length} lifetime`} />
        <KPI label="Total Revenue" value={formatINR(total)} sub={`Paid ${formatINR(paid)}`} />
        <KPI label="Vendors" value={String(vendors.filter((v) => v.status === "Active").length)} sub={`${vendors.length} in directory`} />
      </div>
    </>
  );
}

function LeadsView() {
  const { leads, update, remove, add } = useLeads();
  const [q, setQ] = useState("");
  const filtered = leads.filter((l) => !q || `${l.name} ${l.eventType} ${l.phone}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Header title="Leads" sub="Inbound enquiries from website, WhatsApp and referrals." action={
        <button onClick={() => add({ name: "New Lead", phone: "+91 ", eventType: "Wedding", locationId: "vijayawada", source: "Website", status: "New" })} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"><Plus className="h-4 w-4" /> New lead</button>
      } />
      <div className="mt-6 flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leads…" className="w-full rounded-full border border-border bg-muted/60 py-2 pl-9 pr-4 text-sm outline-none focus:border-primary focus:bg-background" />
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Lead</th>
              <th className="px-5 py-3 text-left font-medium">Event</th>
              <th className="px-5 py-3 text-left font-medium">Location</th>
              <th className="px-5 py-3 text-left font-medium">Source</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-primary-wash/40">
                <td className="px-5 py-4"><div className="font-medium">{l.name}</div><div className="text-xs text-muted-foreground">{l.phone}</div></td>
                <td className="px-5 py-4 text-muted-foreground">{l.eventType}{l.date ? ` · ${l.date}` : ""}</td>
                <td className="px-5 py-4 text-muted-foreground">{findLocation(l.locationId).name}</td>
                <td className="px-5 py-4 text-muted-foreground">{l.source}</td>
                <td className="px-5 py-4">
                  <select value={l.status} onChange={(e) => update(l.id, { status: e.target.value as Lead["status"] })} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                    {(["New", "Contacted", "Qualified", "Converted", "Lost"] as const).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-5 py-4 text-right">
                  <button onClick={() => remove(l.id)} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function CustomersView() {
  const { bookings } = useBookings();
  const grouped = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; events: number; spend: number; last: string; locationId?: string }>();
    bookings.forEach((b) => {
      const cur = map.get(b.client) ?? { name: b.client, phone: b.phone, events: 0, spend: 0, last: b.date, locationId: b.locationId };
      cur.events += 1; cur.spend += b.amount;
      if (b.date > cur.last) cur.last = b.date;
      map.set(b.client, cur);
    });
    return [...map.values()].sort((a, b) => b.spend - a.spend);
  }, [bookings]);
  return (
    <>
      <Header title="Customers" sub={`${grouped.length} customers on record.`} />
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {grouped.map((c) => (
          <div key={c.name} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-hero font-semibold text-primary-foreground">{c.name.slice(0, 1)}</div>
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-muted-foreground">{c.phone}</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl bg-primary-wash p-2"><div className="text-[10px] text-muted-foreground">Events</div><div className="font-semibold">{c.events}</div></div>
              <div className="rounded-xl bg-primary-wash p-2"><div className="text-[10px] text-muted-foreground">Spend</div><div className="font-semibold">{formatINR(c.spend)}</div></div>
              <div className="rounded-xl bg-primary-wash p-2"><div className="text-[10px] text-muted-foreground">Last</div><div className="font-semibold">{c.last.slice(5)}</div></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function BookingsView() {
  const { bookings, update, remove } = useBookings();
  const { vendors } = useVendors();
  const [assignFor, setAssignFor] = useState<string | null>(null);
  const active = bookings.find((b) => b.id === assignFor);
  return (
    <>
      <Header title="Bookings" sub="Manage confirmations, vendors and payments." />
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
       <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">ID</th>
              <th className="px-5 py-3 text-left font-medium">Customer</th>
              <th className="px-5 py-3 text-left font-medium">Event / Functions</th>
              <th className="px-5 py-3 text-left font-medium">Location · Date</th>
              <th className="px-5 py-3 text-left font-medium">Vendors</th>
              <th className="px-5 py-3 text-left font-medium">Payment</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-primary-wash/40">
                <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{b.id}</td>
                <td className="px-5 py-4"><div className="font-medium">{b.client}</div><div className="text-xs text-muted-foreground">{b.phone}</div></td>
                <td className="px-5 py-4"><div>{b.type}</div><div className="text-xs text-muted-foreground">{(b.functions ?? []).join(", ") || "—"}</div></td>
                <td className="px-5 py-4 text-muted-foreground">{b.locationId ? findLocation(b.locationId).name : "—"}<div className="text-xs">{b.date}</div></td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-1">
                    {(b.assignedVendorIds ?? []).map((id) => (
                      <span key={id} className="rounded-full bg-primary-wash px-2 py-0.5 text-[11px] text-primary-deep">{vendors.find((v) => v.id === id)?.name ?? id}</span>
                    ))}
                    <button onClick={() => setAssignFor(b.id)} className="rounded-full border border-dashed border-border px-2 py-0.5 text-[11px] text-muted-foreground hover:text-foreground">+ Assign</button>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <select value={b.paymentStatus ?? "Unpaid"} onChange={(e) => update(b.id, { paymentStatus: e.target.value as Booking["paymentStatus"] })} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                    {(["Unpaid", "Advance Paid", "Partial", "Paid"] as const).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-5 py-4">
                  <select value={b.status} onChange={(e) => update(b.id, { status: e.target.value as Booking["status"] })} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                    {(["Pending", "Confirmed", "In Production", "Completed"] as const).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-5 py-4 text-right">
                  <button onClick={() => remove(b.id)} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
       </div>
      </div>
      {active && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-foreground/40 p-4" onClick={() => setAssignFor(null)}>
          <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-elegant" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Assign vendors — {active.id}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{active.client} · {active.type}</p>
            <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
              {vendors.map((v) => {
                const on = (active.assignedVendorIds ?? []).includes(v.id);
                return (
                  <label key={v.id} className="flex items-center gap-3 rounded-2xl border border-border p-3 text-sm">
                    <input type="checkbox" checked={on} onChange={() => {
                      const cur = new Set(active.assignedVendorIds ?? []);
                      if (on) cur.delete(v.id); else cur.add(v.id);
                      update(active.id, { assignedVendorIds: [...cur] });
                    }} className="h-4 w-4 accent-[color:var(--primary)]" />
                    <div className="flex-1"><div className="font-medium">{v.name}</div><div className="text-xs text-muted-foreground">{v.category} · {findLocation(v.locationId).name}</div></div>
                  </label>
                );
              })}
            </div>
            <button onClick={() => setAssignFor(null)} className="mt-4 w-full rounded-full bg-foreground py-2.5 text-sm font-medium text-background">Done</button>
          </div>
        </div>
      )}
    </>
  );
}

function VendorsView() {
  const { vendors, add, update, remove } = useVendors();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Decoration" as const, locationId: "vijayawada", phone: "", email: "" });
  return (
    <>
      <Header title="Vendors" sub="Directory of partners with portfolios and availability." action={
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"><Plus className="h-4 w-4" /> Add vendor</button>
      } />
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vendors.map((v) => (
          <div key={v.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary-wash px-2.5 py-1 text-xs font-medium text-primary-deep">{v.category}</span>
              <select value={v.status} onChange={(e) => update(v.id, { status: e.target.value as any })} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs">
                {(["Active", "On Hold", "Inactive"] as const).map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <h3 className="mt-4 font-display text-xl">{v.name}</h3>
            <div className="mt-2 space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {findLocation(v.locationId).name}</div>
              <div className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {v.phone}</div>
              <div className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> {v.email}</div>
            </div>
            {v.portfolio.length > 0 && (
              <div className="mt-3 flex gap-1.5">
                {v.portfolio.slice(0, 3).map((src, i) => <img key={i} src={src} className="h-12 w-12 rounded-lg object-cover" alt="" />)}
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button onClick={() => remove(v.id)} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
      {open && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-foreground/40 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-3xl bg-card p-6 shadow-elegant" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Add vendor</h3>
            <div className="mt-4 space-y-3 text-sm">
              <input placeholder="Vendor name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-2xl border border-border bg-background px-4 py-2.5 outline-none focus:border-primary" />
              <div className="grid grid-cols-2 gap-2">
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as any })} className="rounded-2xl border border-border bg-background px-3 py-2.5">
                  {["Decoration", "Catering", "Photography", "Entertainment", "Production", "Hospitality", "Transport"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <select value={form.locationId} onChange={(e) => setForm({ ...form, locationId: e.target.value })} className="rounded-2xl border border-border bg-background px-3 py-2.5">
                  {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              </div>
              <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-2xl border border-border bg-background px-4 py-2.5" />
              <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-border bg-background px-4 py-2.5" />
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => { add({ ...form, portfolio: [], documents: [], availableDates: [], status: "Active" }); setOpen(false); }} className="flex-1 rounded-full bg-foreground py-2.5 text-sm font-medium text-background">Save</button>
              <button onClick={() => setOpen(false)} className="rounded-full border border-border px-4 py-2.5 text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function GalleryView() {
  const { items, add, update, remove } = useGallery();
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState<string>("all");
  const filtered = items.filter((i) => (loc === "all" || i.locationId === loc) && (!q || `${i.category} ${i.eventType}`.toLowerCase().includes(q.toLowerCase())));

  const onUpload = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((f) => {
      const url = URL.createObjectURL(f);
      add({ url, kind: f.type.startsWith("video") ? "video" : "image", category: "Uncategorised", locationId: loc === "all" ? "vijayawada" : loc, eventType: "General", featured: false });
    });
  };

  return (
    <>
      <Header title="Gallery CMS" sub="Upload, tag and feature imagery for the marketing site." action={
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">
          <Upload className="h-4 w-4" /> Upload
          <input type="file" accept="image/*,video/*" multiple className="hidden" onChange={(e) => onUpload(e.target.files)} />
        </label>
      } />
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search category, event…" className="w-full rounded-full border border-border bg-muted/60 py-2 pl-9 pr-4 text-sm outline-none focus:border-primary focus:bg-background" />
        </div>
        <select value={loc} onChange={(e) => setLoc(e.target.value)} className="rounded-full border border-border bg-background px-3 py-2 text-sm">
          <option value="all">All locations</option>
          {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </div>
      <div
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); onUpload(e.dataTransfer.files); }}
      >
        {filtered.map((it) => (
          <div key={it.id} className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            {it.kind === "image" ? (
              <img src={it.url} alt="" className="h-56 w-full object-cover" />
            ) : (
              <video src={it.url} className="h-56 w-full object-cover" controls />
            )}
            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary-wash px-2 py-0.5 text-[11px] text-primary-deep">{it.category}</span>
                <button onClick={() => update(it.id, { featured: !it.featured })} className={cn("inline-flex items-center gap-1 text-xs", it.featured ? "text-primary-deep" : "text-muted-foreground hover:text-foreground")}><Star className={cn("h-3.5 w-3.5", it.featured && "fill-current")} /> {it.featured ? "Featured" : "Feature"}</button>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{it.eventType} · {findLocation(it.locationId).name}</span>
                <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="col-span-full rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">Drop files anywhere to upload, or use the button above.</div>}
      </div>
    </>
  );
}

function PaymentsView() {
  const { bookings } = useBookings();
  const total = bookings.reduce((s, b) => s + b.amount, 0);
  const paid = bookings.filter((b) => b.paymentStatus === "Paid").reduce((s, b) => s + b.amount, 0);
  return (
    <>
      <Header title="Payments" sub="Invoices, receipts and outstanding balances." />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <KPI label="Total billed" value={formatINR(total)} />
        <KPI label="Collected" value={formatINR(paid)} />
        <KPI label="Outstanding" value={formatINR(total - paid)} />
      </div>
      <PaymentsCalendar bookings={bookings} />
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr><th className="px-5 py-3 text-left font-medium">Invoice</th><th className="px-5 py-3 text-left font-medium">Customer</th><th className="px-5 py-3 text-left font-medium">Date</th><th className="px-5 py-3 text-right font-medium">Amount</th><th className="px-5 py-3 text-left font-medium">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-primary-wash/40">
                <td className="px-5 py-4 font-mono text-xs text-muted-foreground">INV-{b.id.replace("VE-", "")}</td>
                <td className="px-5 py-4 font-medium">{b.client}</td>
                <td className="px-5 py-4 text-muted-foreground">{b.date}</td>
                <td className="px-5 py-4 text-right font-medium">{formatINR(b.amount)}</td>
                <td className="px-5 py-4">{b.paymentStatus ?? "Unpaid"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function PaymentsCalendar({ bookings }: { bookings: Booking[] }) {
  const today = new Date();
  const [cursor, setCursor] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const first = new Date(cursor.y, cursor.m, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const monthLabel = first.toLocaleString("en-IN", { month: "long", year: "numeric" });

  const byDate = useMemo(() => {
    const map = new Map<string, Booking[]>();
    bookings.forEach((b) => {
      const arr = map.get(b.date) ?? [];
      arr.push(b);
      map.set(b.date, arr);
    });
    return map;
  }, [bookings]);

  const cells: (number | null)[] = [
    ...Array(startWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const shift = (delta: number) => {
    let m = cursor.m + delta, y = cursor.y;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setCursor({ y, m });
  };

  const dot = (b: Booking) => {
    const s = b.paymentStatus ?? "Unpaid";
    if (s === "Paid") return "bg-primary";
    if (s === "Partial" || s === "Advance Paid") return "bg-amber-400";
    return "bg-destructive/70";
  };

  return (
    <div className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Payments calendar</div>
          <div className="mt-0.5 font-display text-xl">{monthLabel}</div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => shift(-1)} className="grid h-8 w-8 place-items-center rounded-full border border-border hover:bg-muted"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => setCursor({ y: today.getFullYear(), m: today.getMonth() })} className="rounded-full border border-border px-3 py-1 text-xs font-medium hover:bg-muted">Today</button>
          <button onClick={() => shift(1)} className="grid h-8 w-8 place-items-center rounded-full border border-border hover:bg-muted"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="py-1">{d}</div>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={i} className="h-20 rounded-xl bg-transparent" />;
          const iso = `${cursor.y}-${String(cursor.m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const list = byDate.get(iso) ?? [];
          const isToday = today.getFullYear() === cursor.y && today.getMonth() === cursor.m && today.getDate() === day;
          const total = list.reduce((s, b) => s + b.amount, 0);
          return (
            <div key={i} className={cn("h-20 overflow-hidden rounded-xl border p-1.5 text-left transition-colors", isToday ? "border-primary bg-primary-wash/50" : "border-border bg-background hover:bg-muted/40")}>
              <div className="flex items-center justify-between">
                <span className={cn("text-xs font-medium", isToday && "text-primary-deep")}>{day}</span>
                {list.length > 0 && <span className="text-[10px] text-muted-foreground">{list.length}</span>}
              </div>
              <div className="mt-1 space-y-0.5">
                {list.slice(0, 2).map((b) => (
                  <div key={b.id} className="flex items-center gap-1 truncate">
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dot(b))} />
                    <span className="truncate text-[10px] text-foreground/80">{b.client}</span>
                  </div>
                ))}
                {total > 0 && <div className="truncate text-[10px] font-medium">{formatINR(total)}</div>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Paid</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" /> Partial / Advance</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive/70" /> Unpaid</span>
      </div>
    </div>
  );
}

function LoginHistoryView() {
  const { history, clear } = useLoginHistory();
  const [q, setQ] = useState("");
  const filtered = history.filter((h) => !q || h.mobile.includes(q.replace(/\D/g, "")));
  const uniqueUsers = new Set(history.map((h) => h.mobile)).size;
  const signups = history.filter((h) => h.event === "signup").length;
  return (
    <>
      <Header
        title="Login History"
        sub="Every mobile-number sign-in / sign-up on the marketing site."
        action={
          history.length > 0 ? (
            <button onClick={clear} className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted">
              <Trash2 className="h-4 w-4" /> Clear log
            </button>
          ) : null
        }
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <KPI label="Total logins" value={String(history.length)} />
        <KPI label="Unique customers" value={String(uniqueUsers)} />
        <KPI label="New sign-ups" value={String(signups)} />
      </div>
      <div className="mt-6 flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search mobile number…" className="w-full rounded-full border border-border bg-muted/60 py-2 pl-9 pr-4 text-sm outline-none focus:border-primary focus:bg-background" />
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Mobile</th>
              <th className="px-5 py-3 text-left font-medium">Event</th>
              <th className="px-5 py-3 text-left font-medium">When</th>
              <th className="px-5 py-3 text-left font-medium">Device</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((h) => {
              const d = new Date(h.timestamp);
              return (
                <tr key={h.id} className="hover:bg-primary-wash/40">
                  <td className="px-5 py-4 font-medium">+91 {h.mobile}</td>
                  <td className="px-5 py-4">
                    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", h.event === "signup" ? "bg-primary-wash text-primary-deep" : "bg-muted text-muted-foreground")}>
                      {h.event === "signup" ? "New sign-up" : "Sign-in"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} · {d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="px-5 py-4 text-xs text-muted-foreground truncate max-w-xs">{h.userAgent ?? "—"}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-sm text-muted-foreground">No logins recorded yet. When a customer verifies OTP on the marketing site, it will show here.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ReportsView() {
  const { bookings } = useBookings();
  const byLoc = locations.map((l) => ({ name: l.name, count: bookings.filter((b) => b.locationId === l.id).length, revenue: bookings.filter((b) => b.locationId === l.id).reduce((s, b) => s + b.amount, 0) }));
  return (
    <>
      <Header title="Reports" sub="Studio performance by location and event type." />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {byLoc.map((l) => (
          <div key={l.name} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <div className="text-sm text-muted-foreground">{l.name}</div>
            <div className="mt-2 font-display text-3xl">{formatINR(l.revenue)}</div>
            <div className="mt-1 text-xs text-muted-foreground">{l.count} bookings</div>
          </div>
        ))}
      </div>
    </>
  );
}

function EmployeesView() {
  const team = [
    { name: "Ananya Rao", role: "Studio Owner", email: "admin@velora.in" },
    { name: "Rahul Verma", role: "Operations Manager", email: "manager@velora.in" },
    { name: "Kavya Iyer", role: "Client Success", email: "kavya@velora.in" },
  ];
  return (
    <>
      <Header title="Employees" sub="Team roster and roles." />
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {team.map((t) => (
          <div key={t.email} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-hero font-semibold text-primary-foreground">{t.name.slice(0, 1)}</div>
              <div><div className="font-medium">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">{t.email}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function SettingsView() {
  return (
    <>
      <Header title="Settings" sub="Studio profile and integrations." />
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft text-sm text-muted-foreground">
        Integrations for payments, SMS, and Lovable Cloud sync will surface here.
      </div>
    </>
  );
}

function NotesView() {
  const { bookings } = useBookings();
  const { notes, add, update, remove, addExpense, removeExpense } = useNotes();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!activeId && bookings.length > 0) setActiveId(bookings[0].id);
  }, [activeId, bookings]);

  const bookingNotes = notes.filter((n) => n.bookingId === activeId);
  const active = bookings.find((b) => b.id === activeId);
  const filteredBookings = bookings.filter(
    (b) => !q || `${b.client} ${b.id} ${b.type}`.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <Header
        title="Event Notes"
        sub="Live notes per event — track timings, on-site expenses and updates."
        action={active ? (
          <button onClick={() => add(active.id, `${active.type} · ${active.date}`)} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">
            <Plus className="h-4 w-4" /> New note
          </button>
        ) : null}
      />
      <div className="mt-6 grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search event…" className="w-full rounded-full border border-border bg-muted/60 py-2 pl-9 pr-4 text-xs outline-none focus:border-primary focus:bg-background" />
          </div>
          <div className="mt-3 max-h-[420px] space-y-1 overflow-y-auto lg:max-h-[560px]">
            {filteredBookings.map((b) => {
              const count = notes.filter((n) => n.bookingId === b.id).length;
              return (
                <button
                  key={b.id}
                  onClick={() => setActiveId(b.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-left text-xs transition-colors",
                    activeId === b.id ? "bg-foreground text-background" : "text-foreground/80 hover:bg-muted",
                  )}
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{b.client}</div>
                    <div className={cn("truncate text-[10px]", activeId === b.id ? "opacity-80" : "text-muted-foreground")}>{b.type} · {b.date}</div>
                  </div>
                  {count > 0 && (
                    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", activeId === b.id ? "bg-background/20" : "bg-primary-wash text-primary-deep")}>{count}</span>
                  )}
                </button>
              );
            })}
            {filteredBookings.length === 0 && <div className="px-3 py-6 text-center text-xs text-muted-foreground">No bookings.</div>}
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          {!active && <div className="rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">Select an event on the left.</div>}
          {active && (
            <>
              <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Active event</div>
                    <div className="mt-0.5 font-display text-xl">{active.client} · {active.type}</div>
                    <div className="text-xs text-muted-foreground">{active.date}{active.venue ? ` · ${active.venue}` : ""}</div>
                  </div>
                  {bookingNotes.length === 0 && (
                    <button onClick={() => add(active.id, `${active.type} · ${active.date}`)} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background">
                      <Plus className="h-3.5 w-3.5" /> Start note
                    </button>
                  )}
                </div>
              </div>

              {bookingNotes.length === 0 && (
                <div className="rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                  No notes yet for this event. Add one to track timings and on-site expenses.
                </div>
              )}

              {bookingNotes.map((n) => (
                <NoteCard
                  key={n.id}
                  note={n}
                  onUpdate={(patch) => update(n.id, patch)}
                  onRemove={() => remove(n.id)}
                  onAddExpense={(label, amount) => addExpense(n.id, label, amount)}
                  onRemoveExpense={(eid) => removeExpense(n.id, eid)}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}

function NoteCard({
  note, onUpdate, onRemove, onAddExpense, onRemoveExpense,
}: {
  note: BookingNote;
  onUpdate: (patch: Partial<BookingNote>) => void;
  onRemove: () => void;
  onAddExpense: (label: string, amount: number) => void;
  onRemoveExpense: (id: string) => void;
}) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [timings, setTimings] = useState(note.timings);
  const [expLabel, setExpLabel] = useState("");
  const [expAmount, setExpAmount] = useState("");
  const [saved, setSaved] = useState<null | number>(null);

  useEffect(() => { setTitle(note.title); setContent(note.content); setTimings(note.timings); }, [note.id]);

  const totalExpense = note.expenses.reduce((s, e) => s + e.amount, 0);
  const dirty = title !== note.title || content !== note.content || timings !== note.timings;

  const save = () => {
    onUpdate({ title, content, timings });
    setSaved(Date.now());
    setTimeout(() => setSaved(null), 1600);
  };

  const addExp = () => {
    const amt = Number(expAmount);
    if (!expLabel.trim() || !Number.isFinite(amt) || amt <= 0) return;
    onAddExpense(expLabel.trim(), amt);
    setExpLabel(""); setExpAmount("");
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="min-w-0 flex-1 rounded-xl bg-transparent px-2 py-1 font-display text-lg outline-none focus:bg-muted/40"
          placeholder="Note title"
        />
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>Updated {new Date(note.updatedAt).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
          <button onClick={onRemove} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Timings</label>
          <textarea
            value={timings}
            onChange={(e) => setTimings(e.target.value)}
            placeholder="10:00 am — Haldi setup&#10;06:30 pm — Baraat arrival&#10;08:00 pm — Reception"
            rows={4}
            className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Short note</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Anything to remember — dietary changes, VIP arrivals, on-site updates…"
            rows={4}
            className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">On-site expenses</label>
          <span className="text-xs font-medium">Total {formatINR(totalExpense)}</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {note.expenses.map((e) => (
            <div key={e.id} className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2 text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <IndianRupee className="h-3.5 w-3.5 shrink-0 text-primary-deep" />
                <span className="truncate">{e.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">{formatINR(e.amount)}</span>
                <button onClick={() => onRemoveExpense(e.id)} className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
          ))}
          {note.expenses.length === 0 && <div className="rounded-xl border border-dashed border-border px-3 py-3 text-center text-xs text-muted-foreground">No expenses logged.</div>}
        </div>
        <div className="mt-2 grid grid-cols-[1fr_140px_auto] gap-2">
          <input value={expLabel} onChange={(e) => setExpLabel(e.target.value)} placeholder="Expense label (e.g. Extra floral)" className="rounded-full border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary" />
          <input value={expAmount} onChange={(e) => setExpAmount(e.target.value)} type="number" min={0} placeholder="Amount ₹" className="rounded-full border border-border bg-background px-3 py-2 text-xs outline-none focus:border-primary" />
          <button onClick={addExp} className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background">Add</button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        {saved && <span className="text-xs text-primary-deep">Saved</span>}
        <button
          onClick={save}
          disabled={!dirty}
          className={cn("rounded-full px-5 py-2 text-xs font-medium transition-opacity", dirty ? "bg-foreground text-background" : "bg-muted text-muted-foreground opacity-70")}
        >
          Update note
        </button>
      </div>
    </div>
  );
}