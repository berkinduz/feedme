import { CalendarDays, ChefHat, ClipboardList, History } from "lucide-react";
import type { Budget, EditorKind, PrepTime, Protein, Season, ServiceType } from "./types";

export const STORAGE_KEY = "buwuse-lunch-state-v4";

export const tabs = [
  { id: "week", label: "Hafta", icon: CalendarDays },
  { id: "foods", label: "Yemekler", icon: ChefHat },
  { id: "list", label: "Liste", icon: ClipboardList },
  { id: "history", label: "Geçmiş", icon: History },
] as const;

export type TabId = (typeof tabs)[number]["id"];

export const editorTabs: { id: EditorKind; label: string }[] = [
  { id: "mains", label: "Ana" },
  { id: "carbs", label: "Karbonhidrat" },
  { id: "sides", label: "Yan" },
];

export const labels = {
  protein: {
    tavuk: "Tavuk",
    hindi: "Hindi",
    et: "Et",
    bakliyat: "Bakliyat",
    yumurta: "Yumurta",
    peynir: "Peynir",
    vejetaryen: "Vejetaryen",
  } satisfies Record<Protein, string>,
  service: {
    cold: "Soğuk",
    warm: "Sıcak",
    both: "İkisi",
  } satisfies Record<ServiceType, string>,
  prep: {
    short: "Kısa",
    medium: "Orta",
    long: "Uzun",
  } satisfies Record<PrepTime, string>,
  season: {
    all: "Tüm yıl",
    summer: "Yaz",
    winter: "Kış",
    spring: "Bahar",
    autumn: "Sonbahar",
  } satisfies Record<Season, string>,
  budget: {
    budget: "Ekonomik",
    medium: "Orta",
  } satisfies Record<Budget, string>,
};
