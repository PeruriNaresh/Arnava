import jsPDF from "jspdf";
import { formatINR } from "@/lib/velora-data";
import type { PlannerSelection, SavedQuotation } from "@/types/planner";
import { findCategory } from "@/data/events";
import { venues, decorations, photography, entertainment, catering, hospitality } from "@/data";

function selectionLines(selection: PlannerSelection): [string, string][] {
  const cat = findCategory(selection.categorySlug);
  const fns = (cat.functions ?? []).filter((f) => selection.functionIds.includes(f.id)).map((f) => f.label).join(", ") || "—";
  const venue = venues.find((v) => v.id === selection.venueId)?.label ?? "—";
  const dec = decorations.find((d) => d.id === selection.decorationId)?.label ?? "—";
  const ph = photography.filter((p) => selection.photographyIds.includes(p.id)).map((p) => p.label).join(", ") || "—";
  const ent = entertainment.filter((e) => selection.entertainmentIds.includes(e.id)).map((e) => e.label).join(", ") || "—";
  const cat2 = catering.find((c) => c.id === selection.cateringId)?.label ?? "—";
  const hos = hospitality.filter((h) => selection.hospitalityIds.includes(h.id)).map((h) => h.label).join(", ") || "—";
  return [
    ["Event", cat.name],
    ["Functions", fns],
    ["Date", selection.date || "—"],
    ["Guests", String(selection.guests)],
    ["Venue", venue],
    ["Decoration", dec],
    ["Photography", ph],
    ["Entertainment", ent],
    ["Catering", cat2],
    ["Hospitality", hos],
  ];
}

export function downloadQuotationPdf(q: SavedQuotation, clientName = "Valued Client") {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  let y = 56;

  // Header
  doc.setFillColor(22, 101, 52);
  doc.rect(0, 0, W, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("Velora Events", 40, 44);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Luxury event planning · Vijayawada", 40, 64);

  doc.setTextColor(20, 20, 20);
  y = 130;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Quotation", 40, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`No: ${q.id}`, W - 200, y);
  doc.text(`Date: ${new Date(q.createdAt).toLocaleDateString("en-IN")}`, W - 200, y + 14);
  doc.text(`Prepared for: ${clientName}`, 40, y + 20);

  y += 56;
  doc.setDrawColor(220);
  doc.line(40, y - 12, W - 40, y - 12);

  // Selection table
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Selection Summary", 40, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  for (const [k, v] of selectionLines(q.selection)) {
    doc.setTextColor(120);
    doc.text(k, 40, y);
    doc.setTextColor(20);
    const lines = doc.splitTextToSize(v, W - 200);
    doc.text(lines, 180, y);
    y += 14 * Math.max(1, lines.length) + 4;
    if (y > 720) { doc.addPage(); y = 60; }
  }

  y += 12;
  doc.setDrawColor(220);
  doc.line(40, y, W - 40, y);
  y += 24;

  // Totals
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Estimate", 40, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  const rows: [string, number][] = [
    ["Subtotal", q.subtotal],
    ["GST (18%)", q.gst],
  ];
  for (const [k, v] of rows) {
    doc.setTextColor(120);
    doc.text(k, 40, y);
    doc.setTextColor(20);
    doc.text(formatINR(v), W - 40, y, { align: "right" });
    y += 16;
  }
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Grand Total", 40, y);
  doc.text(formatINR(q.total), W - 40, y, { align: "right" });

  y += 40;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text("Indicative estimate. Final quotation subject to venue availability, date and scope confirmation.", 40, y, { maxWidth: W - 80 });

  doc.save(`Velora-Quotation-${q.id}.pdf`);
}