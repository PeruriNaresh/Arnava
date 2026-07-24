import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/velora-data";

export function SelectCard({
  label,
  price,
  selected,
  onClick,
  sub,
}: {
  label: string;
  price?: number;
  selected: boolean;
  onClick: () => void;
  sub?: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group flex items-center justify-between rounded-2xl border p-4 text-left transition-all",
        selected ? "border-primary bg-primary-wash shadow-soft" : "border-border hover:border-primary/40 hover:bg-primary-wash/40",
      )}
    >
      <div className="min-w-0">
        <div className="truncate font-medium">{label}</div>
        {sub && <div className="mt-0.5 truncate text-xs text-muted-foreground">{sub}</div>}
        {typeof price === "number" && <div className="mt-0.5 text-xs text-muted-foreground">+ {formatINR(price)}</div>}
      </div>
      <div className={cn("grid h-6 w-6 flex-shrink-0 place-items-center rounded-full border transition-colors", selected ? "border-primary bg-primary text-primary-foreground" : "border-border")}>
        {selected && <Check className="h-3.5 w-3.5" />}
      </div>
    </motion.button>
  );
}