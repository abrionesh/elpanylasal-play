import { Banknote, Beer, Croissant, Ticket, UtensilsCrossed, Wine, type LucideIcon } from "lucide-react";
import type { SymbolId } from "@/lib/play/content";

export const SYMBOL_ICON: Record<SymbolId, LucideIcon> = {
  pan_sal: Croissant,
  loteria: Ticket,
  cena: Wine,
  tapa: UtensilsCrossed,
  cana: Beer,
  euro: Banknote,
};