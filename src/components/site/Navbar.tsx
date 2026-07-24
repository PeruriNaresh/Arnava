import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useMemo, useState } from "react";
import { Menu, X, MapPin, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "@/hooks/useLocation";
import { districtsByRegion, findDistrict } from "@/data/ap-districts";

const links = [
  { to: "/", label: "Home" },
  { to: "/categories", label: "Categories" },
  { to: "/pricing", label: "Pricing" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [locQuery, setLocQuery] = useState("");
  const { scrollY } = useScroll();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { isAuthenticated } = useAuth();
  const { locationId, setLocation } = useLocation();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 8));

  const currentDistrict = findDistrict(locationId) ?? findDistrict("krishna");
  const currentLabel = currentDistrict?.name ?? "Select district";

  const filteredRegions = useMemo(() => {
    const q = locQuery.trim().toLowerCase();
    const entries = Object.entries(districtsByRegion) as [
      keyof typeof districtsByRegion,
      typeof districtsByRegion[keyof typeof districtsByRegion],
    ][];
    if (!q) return entries;
    return entries
      .map(([region, list]) => [region, list.filter((d) => d.name.toLowerCase().includes(q))] as const)
      .filter(([, list]) => list.length > 0);
  }, [locQuery]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4"
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
          scrolled ? "glass shadow-soft" : "bg-transparent",
        )}
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-hero shadow-glow">
            <span className="font-display text-base font-semibold text-primary-foreground">V</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Velora</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active ? "bg-foreground text-background" : "text-foreground/70 hover:text-foreground",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setLocOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium text-foreground/80 hover:text-foreground"
              aria-label="Select location"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{currentLabel}</span>
              <ChevronDown className="h-3 w-3" />
            </button>
            {locOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 max-h-[70vh] w-72 overflow-y-auto rounded-2xl glass p-2 shadow-elegant"
              >
                <div className="sticky top-0 bg-transparent px-1 pb-2">
                  <input
                    autoFocus
                    value={locQuery}
                    onChange={(e) => setLocQuery(e.target.value)}
                    placeholder="Search district…"
                    className="w-full rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs outline-none focus:border-primary"
                  />
                </div>
                {filteredRegions.map(([region, list]) => (
                  <div key={region as string} className="mb-1">
                    <div className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {region as string}
                    </div>
                    {list.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => { setLocation(d.id); setLocOpen(false); setLocQuery(""); }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                          locationId === d.id ? "bg-foreground text-background" : "text-foreground/80 hover:bg-muted",
                        )}
                      >
                        <span>{d.name}</span>
                        <span className={cn("text-[10px]", locationId === d.id ? "opacity-80" : "text-muted-foreground")}>District</span>
                      </button>
                    ))}
                  </div>
                ))}
                {filteredRegions.length === 0 && (
                  <div className="px-3 py-4 text-center text-xs text-muted-foreground">No districts found</div>
                )}
              </motion.div>
            )}
          </div>
          {isAuthenticated ? (
            <Link to="/customer" className="hidden rounded-full bg-gradient-hero px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:scale-[1.04] md:inline-block">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/auth" className="hidden rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground/70 hover:text-foreground md:inline-block">
                Sign in
              </Link>
              <Link to="/auth" className="hidden rounded-full bg-gradient-hero px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:scale-[1.04] md:inline-block">
                Book Consultation
              </Link>
            </>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center rounded-full glass md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-3xl glass p-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-muted">
                {l.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <Link to="/customer" onClick={() => setOpen(false)} className="mt-1 rounded-xl bg-gradient-hero px-3 py-2.5 text-center text-sm font-medium text-primary-foreground">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/auth" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-muted">
                  Sign in
                </Link>
                <Link to="/auth" onClick={() => setOpen(false)} className="mt-1 rounded-xl bg-gradient-hero px-3 py-2.5 text-center text-sm font-medium text-primary-foreground">
                  Book Consultation
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}