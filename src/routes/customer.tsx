import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Calendar, Users, Images, Truck, FileText, Settings, Search,
  TrendingUp, IndianRupee, CalendarCheck, Inbox, ArrowUpRight, Plus, Trash2, MapPin, Phone, Mail, Sparkles, Download, LogOut, User as UserIcon, Wallet, LifeBuoy, MessageCircle, Menu, X,
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { cn } from "@/lib/utils";
import { useBookings, type Booking } from "@/lib/bookings-store";
import { BookingDialog } from "@/components/site/BookingDialog";
import { vijayawadaVenues, categories, formatINR } from "@/lib/velora-data";
import { EventBuilder } from "@/components/planner/EventBuilder";
import { useAuth } from "@/hooks/useAuth";
import { useQuotations } from "@/lib/quotations-store";
import { downloadQuotationPdf } from "@/lib/quotation-pdf";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";

export const Route = createFileRoute("/customer")({
  head: () => ({ meta: [{ title: "Customer Portal — Velora Events" }, { name: "robots", content: "noindex" }] }),
  component: CustomerPortal,
});

type Tab = "dashboard" | "events" | "create" | "quotations" | "payments" | "gallery" | "profile" | "support";

const nav: { tab: Tab; label: string; icon: any }[] = [
  { tab: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { tab: "events", label: "My Events", icon: Calendar },
  { tab: "create", label: "Create Event", icon: Sparkles },
  { tab: "quotations", label: "Quotations", icon: FileText },
  { tab: "payments", label: "Payments", icon: Wallet },
  { tab: "gallery", label: "Gallery", icon: Images },
  { tab: "profile", label: "Profile", icon: UserIcon },
  { tab: "support", label: "Support", icon: LifeBuoy },
];

function CustomerPortal() {
  const navigate = useNavigate();
  const { user, ready, isAuthenticated } = useAuth();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [newOpen, setNewOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { bookings } = useBookings();

  useEffect(() => {
    if (ready && !isAuthenticated) navigate({ to: "/auth", search: { redirect: "/customer" } });
  }, [ready, isAuthenticated, navigate]);

  if (!ready || !isAuthenticated) {
    return <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">Checking your session…</div>;
  }

  return (
    <div className="min-h-screen bg-primary-wash/40">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <Sidebar tab={tab} setTab={setTab} />
        <div className="min-w-0">
          <Topbar search={search} setSearch={setSearch} onNew={() => setNewOpen(true)} onMenu={() => setMobileOpen(true)} />
          <main className="p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {tab === "dashboard" && <Overview bookings={bookings} onNew={() => setNewOpen(true)} setTab={setTab} />}
                {tab === "events" && <EventsView bookings={bookings} search={search} onNew={() => setNewOpen(true)} />}
                {tab === "create" && <BuilderView />}
                {tab === "quotations" && <QuotationsView />}
                {tab === "payments" && <PaymentsView bookings={bookings} />}
                {tab === "gallery" && <GalleryView />}
                {tab === "profile" && <ProfileView />}
                {tab === "support" && <SupportView />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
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
                  <span className="font-display text-base font-semibold">Velora</span>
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
              <div className="m-3 rounded-2xl border border-border bg-background p-4 text-xs">
                <div className="text-muted-foreground">Signed in as</div>
                <div className="mt-0.5 truncate font-medium">{user?.name ?? "Guest"}</div>
                <div className="truncate text-[11px] text-muted-foreground">+91 {user?.mobile}</div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
      <BookingDialog open={newOpen} onClose={() => setNewOpen(false)} title="Create a new booking" />
    </div>
  );
}

function Sidebar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <aside className="hidden border-r border-border bg-card lg:flex lg:flex-col">
      <Link to="/" className="flex items-center gap-2 px-6 py-5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-hero shadow-glow">
          <span className="font-display text-base font-semibold text-primary-foreground">V</span>
        </span>
        <span className="font-display text-lg font-semibold">Velora</span>
      </Link>
      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((n) => (
          <button key={n.tab} onClick={() => setTab(n.tab)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", tab === n.tab ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <n.icon className="h-4 w-4" />{n.label}
          </button>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-gradient-hero p-5 text-primary-foreground shadow-glow">
        <div className="text-xs uppercase tracking-wider opacity-80">Pro tip</div>
        <p className="mt-1 text-sm">Pin recurring vendors to speed up invoice generation.</p>
      </div>
    </aside>
  );
}

function Topbar({ search, setSearch, onNew, onMenu }: { search: string; setSearch: (s: string) => void; onNew: () => void; onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-xl sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
      <button onClick={onMenu} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-card lg:hidden"><Menu className="h-4 w-4" /></button>
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search bookings…" className="w-full rounded-full border border-border bg-muted/60 py-2 pl-9 pr-4 text-sm outline-none focus:border-primary focus:bg-background" />
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button onClick={onNew} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-2 text-xs font-medium text-background hover:opacity-90 sm:px-4 sm:text-sm">
          <Plus className="h-4 w-4" /> <span className="hidden sm:inline">New booking</span><span className="sm:hidden">New</span>
        </button>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-hero font-semibold text-primary-foreground">A</div>
      </div>
    </header>
  );
}

// -------- Overview --------
const revenueData = [
  { m: "Jan", v: 42 }, { m: "Feb", v: 58 }, { m: "Mar", v: 71 }, { m: "Apr", v: 65 },
  { m: "May", v: 89 }, { m: "Jun", v: 104 }, { m: "Jul", v: 128 }, { m: "Aug", v: 142 },
  { m: "Sep", v: 119 }, { m: "Oct", v: 156 }, { m: "Nov", v: 174 }, { m: "Dec", v: 198 },
];
const weeklyBookings = [
  { d: "Mon", v: 4 }, { d: "Tue", v: 7 }, { d: "Wed", v: 5 }, { d: "Thu", v: 9 },
  { d: "Fri", v: 12 }, { d: "Sat", v: 16 }, { d: "Sun", v: 11 },
];

function Overview({ bookings, onNew, setTab }: { bookings: Booking[]; onNew: () => void; setTab: (t: Tab) => void }) {
  const totalRevenue = bookings.reduce((s, b) => s + b.amount, 0);
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const thisMonth = bookings.filter((b) => new Date(b.date).getMonth() === new Date().getMonth()).length;
  const cards = [
    { label: "Total Bookings", value: bookings.length.toString(), delta: "+12.4%", Icon: CalendarCheck },
    { label: "Revenue", value: formatINR(totalRevenue), delta: "+8.1%", Icon: IndianRupee },
    { label: "Events This Month", value: String(thisMonth), delta: "+5", Icon: Calendar },
    { label: "Pending Requests", value: String(pending), delta: "+3", Icon: Inbox },
  ];
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Good morning, Ananya</h1>
          <p className="mt-1 text-sm text-muted-foreground">Here's what's happening across your studio today.</p>
        </div>
        <button onClick={onNew} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-hero px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:scale-105 transition-transform">
          <Plus className="h-4 w-4" /> New booking
        </button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.03 }} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{c.label}</span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-wash text-primary-deep"><c.Icon className="h-4 w-4" /></span>
            </div>
            <div className="mt-3 font-display text-3xl">{c.value}</div>
            <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary-deep"><TrendingUp className="h-3 w-3" />{c.delta} vs last period</div>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between"><h3 className="font-medium">Revenue (last 12 months)</h3><span className="text-xs text-muted-foreground">INR · lakhs</span></div>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.19 145)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.74 0.19 145)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.93 0.005 250)" />
                <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} stroke="oklch(0.55 0.02 260)" />
                <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="oklch(0.55 0.02 260)" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.93 0.005 250)" }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.63 0.17 148)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Bookings this week</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <BarChart data={weeklyBookings}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.93 0.005 250)" />
                <XAxis dataKey="d" tickLine={false} axisLine={false} fontSize={11} stroke="oklch(0.55 0.02 260)" />
                <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="oklch(0.55 0.02 260)" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.93 0.005 250)" }} />
                <Bar dataKey="v" radius={[8, 8, 0, 0]} fill="oklch(0.74 0.19 145)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
          <div>
            <h3 className="font-medium">Recent bookings</h3>
            <p className="text-xs text-muted-foreground">Latest reservations across all studios.</p>
          </div>
          <button onClick={() => setTab("events")} className="text-xs font-medium text-primary-deep hover:underline">View all →</button>
        </div>
        <BookingsTable bookings={bookings.slice(0, 6)} />
      </div>
    </>
  );
}

// -------- My Events (bookings) --------
function EventsView({ bookings, search, onNew }: { bookings: Booking[]; search: string; onNew: () => void }) {
  const [filter, setFilter] = useState<"All" | Booking["status"]>("All");
  const { update, remove } = useBookings();
  const filtered = bookings.filter((b) => {
    if (filter !== "All" && b.status !== filter) return false;
    if (search && !`${b.client} ${b.type} ${b.id} ${b.venue ?? ""}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  return (
    <>
      <Header title="My Events" sub="Every reservation, from pending to production." action={<button onClick={onNew} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"><Plus className="h-4 w-4" /> New booking</button>} />
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
          <div className="flex gap-2">
            {(["All", "Pending", "Confirmed", "In Production", "Completed"] as const).map((t) => (
              <button key={t} onClick={() => setFilter(t)} className={cn("rounded-full px-3 py-1.5 text-xs font-medium", filter === t ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:bg-accent")}>{t}</button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">{filtered.length} of {bookings.length}</span>
        </div>
        <BookingsTable bookings={filtered} onStatus={(id, s) => update(id, { status: s })} onDelete={remove} />
      </div>
    </>
  );
}

function BookingsTable({ bookings, onStatus, onDelete }: { bookings: Booking[]; onStatus?: (id: string, s: Booking["status"]) => void; onDelete?: (id: string) => void }) {
  const cycle = (s: Booking["status"]): Booking["status"] =>
    s === "Pending" ? "Confirmed" : s === "Confirmed" ? "In Production" : s === "In Production" ? "Completed" : "Pending";
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-5 py-3 text-left font-medium">ID</th>
            <th className="px-5 py-3 text-left font-medium">Client</th>
            <th className="px-5 py-3 text-left font-medium">Type</th>
            <th className="px-5 py-3 text-left font-medium">Date</th>
            <th className="px-5 py-3 text-right font-medium">Amount</th>
            <th className="px-5 py-3 text-left font-medium">Status</th>
            <th className="px-5 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bookings.length === 0 && (
            <tr><td colSpan={7} className="px-5 py-10 text-center text-sm text-muted-foreground">No bookings match your filter.</td></tr>
          )}
          {bookings.map((b) => (
            <tr key={b.id} className="transition-colors hover:bg-primary-wash/40">
              <td className="px-5 py-4 font-mono text-xs text-muted-foreground">{b.id}</td>
              <td className="px-5 py-4 font-medium">{b.client}<div className="text-xs text-muted-foreground">{b.phone}</div></td>
              <td className="px-5 py-4 text-muted-foreground">{b.type}</td>
              <td className="px-5 py-4 text-muted-foreground">{b.date}</td>
              <td className="px-5 py-4 text-right font-medium">{formatINR(b.amount)}</td>
              <td className="px-5 py-4">
                <button
                  onClick={() => onStatus?.(b.id, cycle(b.status))}
                  disabled={!onStatus}
                  className={cn("rounded-full px-2.5 py-1 text-xs font-medium transition-opacity",
                    onStatus && "hover:opacity-80 cursor-pointer",
                    b.status === "Confirmed" && "bg-primary-tint text-primary-deep",
                    b.status === "In Production" && "bg-accent text-accent-foreground",
                    b.status === "Pending" && "bg-muted text-muted-foreground",
                    b.status === "Completed" && "bg-foreground text-background",
                  )}
                >{b.status}</button>
              </td>
              <td className="px-5 py-4 text-right">
                <div className="flex justify-end gap-1">
                  {onDelete && (
                    <button onClick={() => onDelete(b.id)} className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                  )}
                  <button className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><ArrowUpRight className="h-3.5 w-3.5" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// -------- Customers (unused, kept for admin extension) --------
function _CustomersView({ bookings }: { bookings: Booking[] }) {
  const byClient = useMemo(() => {
    const map = new Map<string, { client: string; phone: string; email?: string; events: number; spend: number; last: string }>();
    bookings.forEach((b) => {
      const cur = map.get(b.client) ?? { client: b.client, phone: b.phone, email: b.email, events: 0, spend: 0, last: b.date };
      cur.events += 1;
      cur.spend += b.amount;
      if (b.date > cur.last) cur.last = b.date;
      map.set(b.client, cur);
    });
    return Array.from(map.values()).sort((a, b) => b.spend - a.spend);
  }, [bookings]);
  return (
    <>
      <Header title="Customers" sub={`${byClient.length} clients have trusted Velora.`} />
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {byClient.map((c) => (
          <motion.div key={c.client} whileHover={{ scale: 1.02 }} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-hero font-semibold text-primary-foreground">{c.client.slice(0, 1)}</div>
              <div>
                <div className="font-medium">{c.client}</div>
                <div className="text-xs text-muted-foreground">{c.phone}</div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <Stat label="Events" value={String(c.events)} />
              <Stat label="Spend" value={formatINR(c.spend)} />
              <Stat label="Last" value={c.last.slice(5)} />
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-primary-wash p-2.5">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-sm font-semibold">{value}</div>
    </div>
  );
}

// -------- Events calendar (unused reference) --------
function _EventsCalendar({ bookings }: { bookings: Booking[] }) {
  const upcoming = [...bookings].filter((b) => new Date(b.date) >= new Date(new Date().toDateString())).sort((a, b) => a.date.localeCompare(b.date));
  const past = [...bookings].filter((b) => new Date(b.date) < new Date(new Date().toDateString())).sort((a, b) => b.date.localeCompare(a.date));
  const byType = categories.map((c) => ({ name: c.name, value: bookings.filter((b) => b.type === c.name).length })).filter((x) => x.value > 0);
  const colors = ["#16a34a", "#10b981", "#22c55e", "#84cc16", "#facc15", "#f59e0b", "#f97316"];
  return (
    <>
      <Header title="Events Calendar" sub="Upcoming productions and recently completed events." />
      <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Section title={`Upcoming · ${upcoming.length}`}>
            {upcoming.length === 0 ? <Empty>No upcoming events.</Empty> : upcoming.map((b) => <EventRow key={b.id} b={b} />)}
          </Section>
          <Section title={`Past · ${past.length}`}>
            {past.length === 0 ? <Empty>No past events.</Empty> : past.slice(0, 8).map((b) => <EventRow key={b.id} b={b} />)}
          </Section>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Event mix</h3>
          <div className="mt-2 h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byType} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>
                  {byType.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}

function EventRow({ b }: { b: Booking }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-card p-4">
      <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-primary-wash text-primary-deep">
        <div className="text-center">
          <div className="text-[10px] uppercase">{new Date(b.date).toLocaleString("en", { month: "short" })}</div>
          <div className="text-sm font-bold leading-none">{new Date(b.date).getDate()}</div>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate font-medium">{b.type} · {b.client}</div>
        <div className="truncate text-xs text-muted-foreground">{b.venue} · {b.guests} guests</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-semibold">{formatINR(b.amount)}</div>
        <div className="text-xs text-muted-foreground">{b.status}</div>
      </div>
    </div>
  );
}

// -------- Gallery --------
function GalleryView() {
  const images = [g1, g2, g3, g4, g5, g6];
  return (
    <>
      <Header title="Gallery" sub="Curate hero shots from past productions." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <motion.div key={i} whileHover={{ scale: 1.02 }} className="group relative overflow-hidden rounded-3xl shadow-soft">
            <img src={src} alt="" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl glass-dark p-3 text-white">
              <span className="text-xs">IMG-{1000 + i}</span>
              <button className="text-xs">Feature →</button>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}

// -------- Vendors (unused, admin) --------
function _VendorsView() {
  const vendors = [
    { name: "Bloom & Co Florals", category: "Decoration", phone: "+91 90000 11111", rating: 4.9 },
    { name: "Aroma Banquets", category: "Catering", phone: "+91 90000 22222", rating: 4.8 },
    { name: "Cinema Studio 47", category: "Photography", phone: "+91 90000 33333", rating: 4.9 },
    { name: "Dhol & Beats", category: "Entertainment", phone: "+91 90000 44444", rating: 4.7 },
    { name: "Lumière Lighting", category: "Production", phone: "+91 90000 55555", rating: 4.8 },
    { name: "Concierge Plus", category: "Hospitality", phone: "+91 90000 66666", rating: 4.6 },
  ];
  return (
    <>
      <Header title="Vendors" sub="Trusted partners powering Velora productions." />
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vendors.map((v) => (
          <motion.div key={v.name} whileHover={{ scale: 1.02 }} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary-wash px-2.5 py-1 text-xs font-medium text-primary-deep">{v.category}</span>
              <span className="text-xs">★ {v.rating}</span>
            </div>
            <h3 className="mt-4 font-display text-xl">{v.name}</h3>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><Phone className="h-3 w-3" /> {v.phone}</div>
          </motion.div>
        ))}
      </div>
      <h3 className="mt-10 font-display text-xl">Vijayawada venues</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {vijayawadaVenues.map((v) => (
          <div key={v.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="font-medium">{v.name}</div>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {v.area} · {v.capacity}</div>
            <div className="mt-3 text-sm">From <span className="font-semibold">{formatINR(v.rentalFrom)}</span></div>
          </div>
        ))}
      </div>
    </>
  );
}

// -------- Invoices (unused, admin) --------
function _InvoicesView({ bookings }: { bookings: Booking[] }) {
  const total = bookings.reduce((s, b) => s + b.amount, 0);
  const paid = bookings.filter((b) => b.status === "Completed").reduce((s, b) => s + b.amount, 0);
  const outstanding = total - paid;
  return (
    <>
      <Header title="Invoices" sub="Track billing across active and completed productions." />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <KPI label="Total billed" value={formatINR(total)} />
        <KPI label="Collected" value={formatINR(paid)} tone="good" />
        <KPI label="Outstanding" value={formatINR(outstanding)} tone="warn" />
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Invoice</th>
              <th className="px-5 py-3 text-left font-medium">Client</th>
              <th className="px-5 py-3 text-left font-medium">Issued</th>
              <th className="px-5 py-3 text-right font-medium">Amount</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-primary-wash/40">
                <td className="px-5 py-4 font-mono text-xs text-muted-foreground">INV-{b.id.replace("VE-", "")}</td>
                <td className="px-5 py-4 font-medium">{b.client}</td>
                <td className="px-5 py-4 text-muted-foreground">{b.date}</td>
                <td className="px-5 py-4 text-right font-medium">{formatINR(b.amount)}</td>
                <td className="px-5 py-4">
                  <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium",
                    b.status === "Completed" ? "bg-primary-tint text-primary-deep" : "bg-muted text-muted-foreground")}>
                    {b.status === "Completed" ? "Paid" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function KPI({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className={cn("mt-2 font-display text-3xl", tone === "good" && "text-primary-deep", tone === "warn" && "text-orange-600")}>{value}</div>
    </div>
  );
}

// -------- Settings --------
function SettingsView() {
  return (
    <>
      <Header title="Settings" sub="Studio profile, notifications and team." />
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Studio profile</h3>
          <div className="mt-4 space-y-3 text-sm">
            <Row icon={MapPin} label="Studio" value="M.G. Road, Benz Circle, Vijayawada 520010" />
            <Row icon={Phone} label="Concierge" value="+91 88855 52388" />
            <Row icon={Mail} label="Email" value="hello@veloraevents.in" />
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Notifications</h3>
          <div className="mt-4 space-y-3">
            {["New booking received", "Status changes", "Daily revenue digest", "Vendor invoice alerts"].map((n) => (
              <label key={n} className="flex items-center justify-between rounded-2xl bg-muted/50 p-3 text-sm">
                {n}
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[color:var(--primary)]" />
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-muted/40 p-3">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-wash text-primary-deep"><Icon className="h-4 w-4" /></span>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
}

// -------- Shared --------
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <h3 className="font-medium">{title}</h3>
      <div className="mt-3 space-y-2">{children}</div>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl bg-muted/40 p-6 text-center text-sm text-muted-foreground">{children}</div>;
}

// -------- Event Builder --------
function BuilderView() {
  return (
    <>
      <Header title="Event Builder" sub="Design your event step-by-step with live pricing and PDF quotation." />
      <div className="mt-6"><EventBuilder /></div>
    </>
  );
}

// -------- Quotations --------
function QuotationsView() {
  const { quotations, remove } = useQuotations();
  const { user } = useAuth();
  return (
    <>
      <Header title="Quotations" sub="Downloadable estimates you've generated from the builder." />
      <div className="mt-6 space-y-3">
        {quotations.length === 0 && <Empty>No quotations yet. Build an event and download a PDF.</Empty>}
        {quotations.map((q) => (
          <div key={q.id} className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground">{q.id}</span>
                <span className="text-xs text-muted-foreground">· {new Date(q.createdAt).toLocaleDateString("en-IN")}</span>
              </div>
              <div className="mt-1 font-medium">{q.summary}</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right"><div className="text-[10px] uppercase text-muted-foreground">Total</div><div className="font-display text-lg">{formatINR(q.total)}</div></div>
              <button onClick={() => downloadQuotationPdf(q, user?.name ?? "Valued Client")} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background"><Download className="h-3.5 w-3.5" /> PDF</button>
              <button onClick={() => remove(q.id)} className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// -------- Profile --------
function ProfileView() {
  const { user, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  useEffect(() => { setName(user?.name ?? ""); setEmail(user?.email ?? ""); }, [user]);
  return (
    <>
      <Header title="Profile" sub="Your Velora account details." />
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Personal details</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mobile</label>
              <div className="mt-1 rounded-2xl bg-muted/50 px-4 py-3 font-mono text-sm">+91 {user?.mobile}</div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <button onClick={() => updateProfile({ name, email })} className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:scale-[1.03] transition-transform">Save changes</button>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h3 className="font-medium">Session</h3>
          <p className="mt-2 text-sm text-muted-foreground">You're signed in since {user ? new Date(user.createdAt).toLocaleDateString("en-IN") : "—"}.</p>
          <button onClick={() => { signOut(); navigate({ to: "/auth" }); }} className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    </>
  );
}
// -------- Payments --------
function PaymentsView({ bookings }: { bookings: Booking[] }) {
  const total = bookings.reduce((s, b) => s + b.amount, 0);
  const paid = bookings.filter((b) => b.status === "Completed").reduce((s, b) => s + b.amount, 0);
  const outstanding = total - paid;
  return (
    <>
      <Header title="Payments" sub="Track invoices, receipts and outstanding balances." />
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <KPI label="Total billed" value={formatINR(total)} />
        <KPI label="Paid" value={formatINR(paid)} tone="good" />
        <KPI label="Outstanding" value={formatINR(outstanding)} tone="warn" />
      </div>
      <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="border-b border-border p-5">
          <h3 className="font-medium">Invoices</h3>
          <p className="text-xs text-muted-foreground">All invoices linked to your bookings.</p>
        </div>
        {bookings.length === 0 ? (
          <Empty>No invoices yet. Your first booking will generate one automatically.</Empty>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left font-medium">Invoice</th>
                <th className="px-5 py-3 text-left font-medium">Event</th>
                <th className="px-5 py-3 text-left font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-primary-wash/40">
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">INV-{b.id.replace("VE-", "")}</td>
                  <td className="px-5 py-4 font-medium">{b.type}</td>
                  <td className="px-5 py-4 text-muted-foreground">{b.date}</td>
                  <td className="px-5 py-4 text-right font-medium">{formatINR(b.amount)}</td>
                  <td className="px-5 py-4">
                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium",
                      b.status === "Completed" ? "bg-primary-tint text-primary-deep" : "bg-muted text-muted-foreground")}>
                      {b.status === "Completed" ? "Paid" : "Pending"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background hover:opacity-90">
                      {b.status === "Completed" ? "Receipt" : "Pay now"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

// -------- Support --------
function SupportView() {
  const faqs = [
    { q: "How do I customise my event?", a: "Head to Create Event and step through the builder — every choice updates the live estimate on the right." },
    { q: "When are payments due?", a: "A 25% retainer confirms the date; the balance is scheduled 7 days before the event." },
    { q: "Can I change my package later?", a: "Yes — until 21 days before the event, you can revise scope from My Events → Edit." },
    { q: "Do you handle destination weddings?", a: "Absolutely. Share your venue in the builder or book a consultation and our concierge will scout." },
  ];
  return (
    <>
      <Header title="Support" sub="We're here around the clock — reach us however you prefer." />
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <a href="tel:+916309767496" className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-transform hover:scale-[1.02]">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-wash text-primary-deep"><Phone className="h-5 w-5" /></span>
          <h3 className="mt-4 font-medium">Call concierge</h3>
          <p className="mt-1 text-sm text-muted-foreground">+91 63097 67496 · 9am – 9pm IST</p>
        </a>
        <a href="https://wa.me/916309767496" target="_blank" rel="noreferrer" className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-transform hover:scale-[1.02]">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-wash text-primary-deep"><MessageCircle className="h-5 w-5" /></span>
          <h3 className="mt-4 font-medium">WhatsApp us</h3>
          <p className="mt-1 text-sm text-muted-foreground">Instant replies from your event manager.</p>
        </a>
        <a href="mailto:hello@veloraevents.in" className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-transform hover:scale-[1.02]">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-wash text-primary-deep"><Mail className="h-5 w-5" /></span>
          <h3 className="mt-4 font-medium">Email support</h3>
          <p className="mt-1 text-sm text-muted-foreground">hello@veloraevents.in</p>
        </a>
      </div>
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h3 className="font-medium">Frequently asked</h3>
        <div className="mt-4 divide-y divide-border">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-medium flex items-center justify-between">
                {f.q}
                <span className="text-muted-foreground transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
