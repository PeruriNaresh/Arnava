import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

const PHONE = "916309767496"; // +91 6309767496
const QUICK = [
  "Hi! I'd like to plan a wedding.",
  "Looking for venue options in Vijayawada.",
  "Need pricing for a birthday event.",
  "Want to book a free consultation.",
];

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const send = (text: string) => {
    const t = (text || msg).trim();
    if (!t) return;
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full text-white shadow-glow"
        style={{ background: "#25D366" }}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-30" style={{ background: "#25D366" }} />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[min(92vw,360px)] overflow-hidden rounded-3xl border border-border bg-card shadow-elegant"
          >
            <div className="flex items-center gap-3 px-5 py-4 text-white" style={{ background: "#075E54" }}>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-lg font-semibold">V</div>
              <div>
                <div className="font-display text-base">Velora Events</div>
                <div className="text-xs opacity-80">Typically replies within minutes</div>
              </div>
            </div>
            <div className="space-y-2 bg-[color:var(--muted)] px-4 py-5">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm text-foreground shadow-soft">
                Namaste! 🙏 How can we help craft your celebration today?
              </div>
              <div className="pt-2">
                <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Quick start</div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-border bg-white px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); send(msg); setMsg(""); }}
              className="flex items-center gap-2 border-t border-border bg-card px-3 py-3"
            >
              <input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                aria-label="Send on WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full text-white transition-transform hover:scale-105"
                style={{ background: "#25D366" }}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="bg-card px-4 pb-3 text-center text-[10px] text-muted-foreground">Opens WhatsApp · +91 63097 67496</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}