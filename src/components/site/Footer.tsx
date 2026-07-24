import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60 bg-primary-wash/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-hero shadow-glow">
              <span className="font-display text-base font-semibold text-primary-foreground">V</span>
            </span>
            <span className="font-display text-xl font-semibold">Velora Events</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Crafting extraordinary celebrations. From intimate gatherings to grand weddings —
            designed, produced, and remembered.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full glass transition-transform hover:scale-110">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Experiences</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/categories" className="hover:text-foreground">Weddings</Link></li>
            <li><Link to="/categories" className="hover:text-foreground">Corporate</Link></li>
            <li><Link to="/categories" className="hover:text-foreground">Birthdays</Link></li>
            <li><Link to="/pricing" className="hover:text-foreground">Plans</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Studio</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/gallery" className="hover:text-foreground">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/login" className="hover:text-foreground">Client login</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Velora Events. All rights reserved.</p>
          <p>Designed with intention. Built for legacy.</p>
        </div>
      </div>
    </footer>
  );
}